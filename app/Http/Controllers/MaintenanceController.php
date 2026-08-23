<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\MaintenanceContract;
use App\Models\MaintenanceVisit;
use App\Models\FaultTicket;
use App\Models\Project;
use App\Models\User;

class MaintenanceController extends Controller
{
    public function index()
    {
        $contracts = MaintenanceContract::with(['project', 'visits.engineer'])->get();
        $visits = MaintenanceVisit::with(['contract.project', 'engineer'])->latest('scheduled_date')->get();
        $tickets = FaultTicket::with(['project', 'technician'])->latest('created_at')->get();
        $projects = Project::orderBy('name')->get(['id', 'name', 'code']);
        $engineers = User::where('is_active', true)->get(['id', 'full_name', 'role']);

        return Inertia::render('Maintenance/Index', [
            'contracts' => $contracts,
            'visits' => $visits,
            'tickets' => $tickets,
            'projects' => $projects,
            'engineers' => $engineers,
        ]);
    }

    public function storeContract(Request $request)
    {
        $validated = $request->validate([
            'project_id' => ['nullable', 'exists:projects,id'],
            'client_name' => ['required', 'string'],
            'system_type' => ['required', 'string'],
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date'],
            'contract_value' => ['required', 'numeric', 'min:0'],
            'visits_per_year' => ['nullable', 'integer', 'min:1'],
            'contact_person' => ['nullable', 'string'],
            'contact_phone' => ['nullable', 'string'],
        ]);

        MaintenanceContract::create($validated);

        return back()->with('success', 'تم تسجيل عقد الصيانة الدورية بنجاح');
    }

    public function storeTicket(Request $request)
    {
        $validated = $request->validate([
            'project_id' => ['nullable', 'exists:projects,id'],
            'reported_by_client' => ['required', 'string'],
            'client_phone' => ['nullable', 'string'],
            'system_type' => ['nullable', 'string'],
            'location' => ['nullable', 'string'],
            'fault_description' => ['required', 'string'],
            'priority' => ['required', 'string'],
            'assigned_to' => ['nullable', 'exists:users,id'],
        ]);

        FaultTicket::create([
            ...$validated,
            'status' => 'open',
        ]);

        return back()->with('success', 'تم فتح تذكرة عطل / طوارئ بنجاح');
    }

    public function resolveTicket(Request $request, string $id)
    {
        $ticket = FaultTicket::findOrFail($id);

        $validated = $request->validate([
            'resolution_notes' => ['required', 'string'],
        ]);

        $ticket->update([
            'status' => 'resolved',
            'resolved_at' => now(),
            'resolution_notes' => $validated['resolution_notes'],
        ]);

        return back()->with('success', 'تم إغلاق البلاغ وتسجيل المعالجة بنجاح');
    }
}
