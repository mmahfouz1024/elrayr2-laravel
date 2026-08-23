<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\DailyLabor;
use App\Models\LaborAttendance;
use App\Models\Project;
use Carbon\Carbon;

class LaborController extends Controller
{
    public function index(Request $request)
    {
        $selectedDate = $request->get('date', now()->toDateString());
        $selectedProjectId = $request->get('project_id');

        $query = LaborAttendance::with(['labor', 'project', 'recorder'])
            ->whereDate('attendance_date', $selectedDate);

        if ($selectedProjectId) {
            $query->where('project_id', $selectedProjectId);
        }

        $attendanceLogs = $query->get();
        $labors = DailyLabor::where('is_active', true)->orderBy('name')->get();
        $projects = Project::where('status', 'active')->orderBy('name')->get(['id', 'name', 'code']);

        // Summary calculations
        $totalDailyWages = $attendanceLogs->sum('calculated_wage');
        $presentCount = $attendanceLogs->where('status', 'present')->count();
        $totalOvertimeHours = $attendanceLogs->sum('overtime_hours');

        return Inertia::render('Labor/Index', [
            'attendance_logs' => $attendanceLogs,
            'labors' => $labors,
            'projects' => $projects,
            'selected_date' => $selectedDate,
            'selected_project_id' => $selectedProjectId,
            'summary' => [
                'total_wages' => (float) $totalDailyWages,
                'present_count' => $presentCount,
                'overtime_hours' => (float) $totalOvertimeHours,
            ],
        ]);
    }

    public function storeLabor(Request $request)
    {
        $validated = $request->validate([
            'worker_name' => ['required', 'string', 'max:255'],
            'craft' => ['required', 'string'],
            'daily_wage' => ['required', 'numeric', 'min:0'],
            'national_id' => ['nullable', 'string'],
            'phone' => ['nullable', 'string'],
        ]);

        DailyLabor::create([
            'name' => $validated['worker_name'],
            'skill' => $validated['craft'],
            'daily_rate' => $validated['daily_wage'],
            'id_number' => $validated['national_id'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'is_active' => true,
        ]);

        return back()->with('success', 'تم إضافة العامل بنجاح');
    }

    public function recordAttendance(Request $request)
    {
        $validated = $request->validate([
            'labor_id' => ['required', 'exists:daily_labor,id'],
            'project_id' => ['required', 'exists:projects,id'],
            'attendance_date' => ['required', 'date'],
            'status' => ['required', 'string'],
            'hours_worked' => ['nullable', 'numeric', 'min:0'],
            'overtime_hours' => ['nullable', 'numeric', 'min:0'],
            'notes' => ['nullable', 'string'],
        ]);

        $labor = DailyLabor::findOrFail($validated['labor_id']);
        $dailyWage = (float) $labor->daily_wage;
        $hourlyRate = $dailyWage / 8;

        $hours = (float) ($validated['hours_worked'] ?? 8);
        $overtime = (float) ($validated['overtime_hours'] ?? 0);

        $calculatedWage = 0;
        if ($validated['status'] === 'present') {
            $calculatedWage = ($hours * $hourlyRate) + ($overtime * $hourlyRate * 1.5);
        }

        LaborAttendance::updateOrCreate(
            [
                'worker_id' => $validated['labor_id'],
                'attendance_date' => $validated['attendance_date'],
            ],
            [
                'project_id' => $validated['project_id'],
                'is_present' => ($validated['status'] === 'present'),
                'hours_worked' => $hours,
                'overtime_hours' => $overtime,
                'daily_rate' => $dailyWage,
                'total_pay' => $calculatedWage,
                'notes' => $validated['notes'] ?? null,
                'recorded_by' => $request->user()?->id,
            ]
        );

        return back()->with('success', 'تم تسجيل حضور العامل بنجاح');
    }
}
