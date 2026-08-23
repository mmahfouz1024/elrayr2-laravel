<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Employee;
use App\Models\AttendanceLog;
use App\Models\PayrollRecord;
use Carbon\Carbon;

class HrController extends Controller
{
    public function index()
    {
        $employees = Employee::withCount(['documents', 'attendanceLogs'])
            ->orderBy('full_name')
            ->get();

        $currentMonth = now()->format('Y-m');
        $payroll = PayrollRecord::with('employee')
            ->where('payroll_month', $currentMonth)
            ->get();

        $todayAttendance = AttendanceLog::with('employee')
            ->whereDate('log_date', now()->toDateString())
            ->get();

        return Inertia::render('HR/Index', [
            'employees' => $employees,
            'payroll' => $payroll,
            'today_attendance' => $todayAttendance,
            'stats' => [
                'total_employees' => $employees->count(),
                'active_employees' => $employees->where('status', 'active')->count(),
                'present_today' => $todayAttendance->where('status', 'present')->count(),
            ],
        ]);
    }

    public function storeEmployee(Request $request)
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'job_title' => ['required', 'string'],
            'department' => ['nullable', 'string'],
            'phone' => ['nullable', 'string'],
            'email' => ['nullable', 'email'],
            'basic_salary' => ['required', 'numeric', 'min:0'],
            'housing_allowance' => ['nullable', 'numeric', 'min:0'],
            'transport_allowance' => ['nullable', 'numeric', 'min:0'],
            'hire_date' => ['nullable', 'date'],
            'contract_type' => ['nullable', 'string'],
        ]);

        $code = 'EMP-' . str_pad((string)(Employee::count() + 1), 4, '0', STR_PAD_LEFT);

        Employee::create([
            'employee_code' => $code,
            ...$validated,
        ]);

        return back()->with('success', 'تم إضافة الموظف بنجاح');
    }

    public function show(string $id)
    {
        $employee = Employee::with(['documents', 'attendanceLogs' => fn($q) => $q->latest('log_date')->take(30), 'payrollRecords'])->findOrFail($id);

        return Inertia::render('HR/Show', [
            'employee' => $employee,
        ]);
    }
}
