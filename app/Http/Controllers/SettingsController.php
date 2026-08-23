<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Company;
use App\Models\SystemSetting;
use App\Models\User;
use App\Models\UserPermission;
use Illuminate\Support\Facades\Hash;

class SettingsController extends Controller
{
    public function index()
    {
        $company = Company::first();
        $settings = SystemSetting::all()->pluck('setting_value', 'setting_key');
        $users = User::with('permissions')->orderBy('full_name')->get();

        return Inertia::render('Settings/Index', [
            'company' => $company,
            'settings' => $settings,
            'users' => $users,
        ]);
    }

    public function updateCompany(Request $request)
    {
        $validated = $request->validate([
            'name_ar' => ['required', 'string'],
            'name_en' => ['nullable', 'string'],
            'cr_number' => ['nullable', 'string'],
            'vat_number' => ['nullable', 'string'],
            'address' => ['nullable', 'string'],
            'phone' => ['nullable', 'string'],
            'email' => ['nullable', 'email'],
        ]);

        $company = Company::first();
        if ($company) {
            $company->update($validated);
        } else {
            Company::create($validated);
        }

        return back()->with('success', 'تم حفظ بيانات الشركة بنجاح');
    }

    public function updateDefaults(Request $request)
    {
        $validated = $request->validate([
            'vat_percentage' => ['required', 'numeric', 'min:0'],
            'retention_percentage' => ['required', 'numeric', 'min:0'],
            'advance_payment_percentage' => ['nullable', 'numeric', 'min:0'],
        ]);

        foreach ($validated as $key => $val) {
            SystemSetting::updateOrCreate(
                ['setting_key' => $key],
                ['setting_value' => (string) $val]
            );
        }

        return back()->with('success', 'تم حفظ الإعدادات الافتراضية للنظام');
    }

    public function storeUser(Request $request)
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'unique:users,email'],
            'role' => ['required', 'string'],
            'phone' => ['nullable', 'string'],
            'password' => ['required', 'string', 'min:6'],
        ]);

        $user = User::create([
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'role' => $validated['role'],
            'phone' => $validated['phone'] ?? null,
            'password' => Hash::make($validated['password']),
            'is_active' => true,
        ]);

        // Default permissions
        $modules = ['dashboard', 'projects', 'estimation', 'procurement', 'labor', 'subcontractors', 'finance', 'maintenance', 'hr', 'settings'];
        foreach ($modules as $mod) {
            $user->permissions()->create([
                'module' => $mod,
                'can_view' => true,
                'can_create' => in_array($validated['role'], ['admin', 'manager']),
                'can_edit' => in_array($validated['role'], ['admin', 'manager']),
                'can_delete' => $validated['role'] === 'admin',
                'can_approve' => in_array($validated['role'], ['admin', 'manager']),
            ]);
        }

        return back()->with('success', 'تم إضافة المستخدم وتعيين الصلاحيات بنجاح');
    }
}
