<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Project;
use App\Models\ProjectPhase;
use App\Models\ProjectDocument;
use App\Models\ProjectProgress;
use App\Models\Expense;
use App\Models\SubcontractorContract;
use App\Models\ClientIpc;
use App\Models\LaborAttendance;
use App\Models\User;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::with(['manager', 'siteEngineer', 'phases'])
            ->withCount(['materialRequests', 'subcontractorContracts'])
            ->latest()
            ->get();

        $users = User::where('is_active', true)->get(['id', 'full_name', 'role']);

        return Inertia::render('Projects/Index', [
            'projects' => $projects,
            'users' => $users,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => ['required', 'string', 'unique:projects,code'],
            'client_name' => ['required', 'string', 'max:255'],
            'client_contact' => ['nullable', 'string'],
            'location' => ['nullable', 'string'],
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date'],
            'contract_value' => ['required', 'numeric', 'min:0'],
            'payment_type' => ['nullable', 'string'],
            'status' => ['nullable', 'string'],
            'project_manager_id' => ['nullable', 'exists:users,id'],
            'site_engineer_id' => ['nullable', 'exists:users,id'],
            'description' => ['nullable', 'string'],
        ]);

        $project = Project::create($validated);

        // Auto-create standard MEP phases
        $defaultPhases = [
            ['phase_name' => 'شبكات الحريق والمواسير (Networks)', 'phase_type' => 'networks', 'weight_percentage' => 35, 'order_index' => 1],
            ['phase_name' => 'الصواعد واللوحات (Risers & Panels)', 'phase_type' => 'risers', 'weight_percentage' => 25, 'order_index' => 2],
            ['phase_name' => 'التجهيزات النهائية والرشاشات (Fixtures)', 'phase_type' => 'fixtures', 'weight_percentage' => 25, 'order_index' => 3],
            ['phase_name' => 'الاختبارات والتشغيل والتسليم (Testing & Commissioning)', 'phase_type' => 'testing', 'weight_percentage' => 15, 'order_index' => 4],
        ];

        foreach ($defaultPhases as $phase) {
            $project->phases()->create($phase);
        }

        return redirect()->route('projects.index')->with('success', 'تم إنشاء المشروع بنجاح مع مراحله القياسية');
    }

    public function show(string $id)
    {
        $project = Project::with([
            'manager',
            'siteEngineer',
            'phases',
            'documents',
            'progressReports.reporter',
        ])->findOrFail($id);

        // Calculate Project Financial Summary
        $totalExpenses = Expense::where('project_id', $id)->where('status', 'approved')->sum('amount');
        $totalLaborWages = LaborAttendance::where('project_id', $id)->sum('calculated_wage');
        $totalSubcontractorWork = SubcontractorContract::where('project_id', $id)->sum('contract_value');
        $totalBilledToClient = ClientIpc::where('project_id', $id)->where('status', 'paid')->sum('net_approved_amount');

        $users = User::where('is_active', true)->get(['id', 'full_name', 'role']);

        return Inertia::render('Projects/Show', [
            'project' => $project,
            'users' => $users,
            'finance_summary' => [
                'contract_value' => (float) $project->contract_value,
                'total_expenses' => (float) $totalExpenses,
                'total_labor_wages' => (float) $totalLaborWages,
                'total_subcontractors' => (float) $totalSubcontractorWork,
                'total_billed' => (float) $totalBilledToClient,
                'total_spent' => (float) ($totalExpenses + $totalLaborWages),
                'net_profit' => (float) ($totalBilledToClient - ($totalExpenses + $totalLaborWages)),
            ],
        ]);
    }

    public function update(Request $request, string $id)
    {
        $project = Project::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'client_name' => ['required', 'string', 'max:255'],
            'client_contact' => ['nullable', 'string'],
            'location' => ['nullable', 'string'],
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date'],
            'contract_value' => ['required', 'numeric', 'min:0'],
            'status' => ['nullable', 'string'],
            'project_manager_id' => ['nullable', 'exists:users,id'],
            'site_engineer_id' => ['nullable', 'exists:users,id'],
            'description' => ['nullable', 'string'],
        ]);

        $project->update($validated);

        return back()->with('success', 'تم تحديث بيانات المشروع بنجاح');
    }

    public function updatePhase(Request $request, string $id, string $phaseId)
    {
        $phase = ProjectPhase::where('project_id', $id)->findOrFail($phaseId);

        $validated = $request->validate([
            'actual_progress' => ['required', 'numeric', 'min:0', 'max:100'],
            'actual_start' => ['nullable', 'date'],
            'actual_end' => ['nullable', 'date'],
        ]);

        $phase->update($validated);

        return back()->with('success', 'تم تحديث نسبة إنجاز المرحلة');
    }

    public function uploadDocument(Request $request, string $id)
    {
        $project = Project::findOrFail($id);

        $validated = $request->validate([
            'document_name' => ['required', 'string'],
            'file_url' => ['required', 'string'],
        ]);

        $project->documents()->create($validated);

        return back()->with('success', 'تم رفع المستند بنجاح');
    }
}
