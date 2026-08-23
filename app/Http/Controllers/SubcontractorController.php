<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Subcontractor;
use App\Models\SubcontractorContract;
use App\Models\SubcontractorIpc;
use App\Models\Project;

class SubcontractorController extends Controller
{
    public function index()
    {
        $subcontractors = Subcontractor::with(['contracts.project', 'contracts.ipcs'])
            ->withCount('contracts')
            ->orderBy('name')
            ->get();

        $contracts = SubcontractorContract::with(['subcontractor', 'project', 'ipcs'])
            ->latest()
            ->get();

        $projects = Project::where('status', 'active')->orderBy('name')->get(['id', 'name', 'code']);

        return Inertia::render('Subcontractors/Index', [
            'subcontractors' => $subcontractors,
            'contracts' => $contracts,
            'projects' => $projects,
        ]);
    }

    public function storeSubcontractor(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'specialty' => ['nullable', 'string'],
            'contact_person' => ['nullable', 'string'],
            'phone' => ['nullable', 'string'],
            'email' => ['nullable', 'email'],
            'cr_number' => ['nullable', 'string'],
            'tax_number' => ['nullable', 'string'],
            'address' => ['nullable', 'string'],
        ]);

        Subcontractor::create($validated);

        return back()->with('success', 'تم إضافة مقاول الباطن بنجاح');
    }

    public function storeContract(Request $request)
    {
        $validated = $request->validate([
            'subcontractor_id' => ['required', 'exists:subcontractors,id'],
            'project_id' => ['required', 'exists:projects,id'],
            'contract_number' => ['required', 'string'],
            'scope_of_work' => ['nullable', 'string'],
            'contract_value' => ['required', 'numeric', 'min:0'],
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date'],
            'retention_percentage' => ['nullable', 'numeric', 'min:0'],
            'advance_payment' => ['nullable', 'numeric', 'min:0'],
        ]);

        SubcontractorContract::create($validated);

        return back()->with('success', 'تم إبرام عقد مقاول الباطن بنجاح');
    }

    public function storeIpc(Request $request)
    {
        $validated = $request->validate([
            'contract_id' => ['required', 'exists:subcontractor_contracts,id'],
            'ipc_number' => ['required', 'string'],
            'period_from' => ['nullable', 'date'],
            'period_to' => ['nullable', 'date'],
            'current_work_value' => ['required', 'numeric', 'min:0'],
            'previous_work_value' => ['nullable', 'numeric', 'min:0'],
            'penalty_amount' => ['nullable', 'numeric', 'min:0'],
        ]);

        $contract = SubcontractorContract::findOrFail($validated['contract_id']);
        $retentionPercentage = (float) $contract->retention_percentage;

        $currentVal = (float) $validated['current_work_value'];
        $prevVal = (float) ($validated['previous_work_value'] ?? 0);
        $penalty = (float) ($validated['penalty_amount'] ?? 0);

        $totalVal = $prevVal + $currentVal;
        $retentionAmount = $currentVal * ($retentionPercentage / 100);
        $netPayable = $currentVal - $retentionAmount - $penalty;

        SubcontractorIpc::create([
            'contract_id' => $validated['contract_id'],
            'ipc_number' => $validated['ipc_number'],
            'period_from' => $validated['period_from'] ?? null,
            'period_to' => $validated['period_to'] ?? null,
            'current_work_value' => $currentVal,
            'previous_work_value' => $prevVal,
            'total_work_value' => $totalVal,
            'retention_amount' => $retentionAmount,
            'penalty_amount' => $penalty,
            'net_payable' => $netPayable,
            'status' => 'approved',
            'approved_by' => $request->user()?->id,
        ]);

        return back()->with('success', 'تم تسجيل مستخلص مقاول الباطن وحساب الاستقطاعات بنجاح');
    }
}
