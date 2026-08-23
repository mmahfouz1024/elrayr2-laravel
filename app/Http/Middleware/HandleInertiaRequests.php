<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Models\Company;
use App\Models\Approval;
use App\Models\FaultTicket;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $company = null;
        try {
            $company = Company::first();
        } catch (\Throwable $e) {
            // DB table might not exist yet during migration
        }

        $pendingApprovalsCount = 0;
        $emergencyTicketsCount = 0;
        try {
            if ($request->user()) {
                $pendingApprovalsCount = Approval::where('status', 'pending')->count();
                $emergencyTicketsCount = FaultTicket::where('status', 'open')
                    ->where(function($q) {
                        $q->where('urgency', 'emergency')
                          ->orWhere('urgency', 'high')
                          ->orWhere('urgency', 'urgent');
                    })->count();
            }
        } catch (\Throwable $e) {
            // ignore
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'full_name' => $request->user()->full_name,
                    'email' => $request->user()->email,
                    'role' => $request->user()->role,
                    'phone' => $request->user()->phone,
                    'avatar_url' => $request->user()->avatar_url,
                    'permissions' => $request->user()->permissions ?? [],
                ] : null,
            ],
            'company' => $company ? [
                'name_ar' => $company->name_ar,
                'name_en' => $company->name_en,
                'cr_number' => $company->cr_number,
                'vat_number' => $company->vat_number,
                'phone' => $company->phone,
                'email' => $company->email,
                'address' => $company->address,
                'logo_url' => $company->logo_url,
            ] : [
                'name_ar' => 'شركة الرايق للمقاولات الكهروميكانيكية',
                'name_en' => 'Al-Rayeq Electromechanical Contracting Co.',
                'phone' => '+20 100 000 0000',
                'email' => 'info@alrayeq-eg.com',
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'info' => fn () => $request->session()->get('info'),
            ],
            'counts' => [
                'pending_approvals' => $pendingApprovalsCount,
                'emergency_tickets' => $emergencyTicketsCount,
            ],
        ];
    }
}
