<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Project;
use App\Models\ClientIpc;
use App\Models\Expense;
use App\Models\DailyLabor;
use App\Models\LaborAttendance;
use App\Models\FaultTicket;
use App\Models\MaterialRequest;
use App\Models\Approval;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Core KPIs
        $activeProjectsCount = Project::where('status', 'active')->count();
        $totalPortfolioValue = Project::sum('contract_value');
        $activeLaborsCount = DailyLabor::where('is_active', true)->count();
        
        $emergencyTicketsCount = 0;
        try {
            $emergencyTicketsCount = FaultTicket::where('status', 'open')
                ->where(function($q) {
                    $q->where('urgency', 'emergency')
                      ->orWhere('urgency', 'high')
                      ->orWhere('urgency', 'urgent');
                })->count();
        } catch (\Throwable $e) {
            $emergencyTicketsCount = FaultTicket::where('status', 'open')->count();
        }

        // 2. Financial Summary
        $totalIncome = ClientIpc::where('status', 'paid')->sum('net_approved_amount');
        $totalExpenses = Expense::where('status', 'approved')->sum('amount');
        $netCashFlow = $totalIncome - $totalExpenses;

        // 3. Projects List for quick view
        $recentProjects = Project::with(['manager', 'siteEngineer'])
            ->latest('created_at')
            ->take(5)
            ->get();

        // 4. Pending Material & Purchase Approvals
        $pendingApprovals = Approval::with('requester')
            ->where('status', 'pending')
            ->latest('created_at')
            ->take(5)
            ->get();

        // 5. Monthly Cashflow Data (Last 6 months)
        $months = [];
        $incomeData = [];
        $expenseData = [];

        for ($i = 5; $i >= 0; $i--) {
            $month = Carbon::now()->subMonths($i);
            $monthLabel = $month->translatedFormat('M Y');
            $months[] = $monthLabel;

            $monthIncome = ClientIpc::whereYear('approval_date', $month->year)
                ->whereMonth('approval_date', $month->month)
                ->sum('net_approved_amount');

            $monthExpense = Expense::whereYear('expense_date', $month->year)
                ->whereMonth('expense_date', $month->month)
                ->sum('amount');

            $incomeData[] = (float) $monthIncome;
            $expenseData[] = (float) $monthExpense;
        }

        // 6. Recent Fault Tickets
        $recentFaultTickets = [];
        try {
            $recentFaultTickets = FaultTicket::with(['technician'])
                ->latest('created_at')
                ->take(5)
                ->get();
        } catch (\Throwable $e) {
            // fallback
        }

        return Inertia::render('Dashboard/Index', [
            'kpis' => [
                'active_projects' => $activeProjectsCount,
                'total_portfolio_value' => (float) $totalPortfolioValue,
                'active_labors' => $activeLaborsCount,
                'emergency_tickets' => $emergencyTicketsCount,
                'total_income' => (float) $totalIncome,
                'total_expenses' => (float) $totalExpenses,
                'net_cash_flow' => (float) $netCashFlow,
            ],
            'recent_projects' => $recentProjects,
            'pending_approvals' => $pendingApprovals,
            'recent_tickets' => $recentFaultTickets,
            'charts' => [
                'cashflow' => [
                    'labels' => $months,
                    'income' => $incomeData,
                    'expenses' => $expenseData,
                ],
            ],
        ]);
    }

    public function details(string $type)
    {
        $data = [];
        $title = '';

        switch ($type) {
            case 'projects':
                $title = 'المشاريع الجارية';
                $data = Project::with(['manager', 'siteEngineer'])->get();
                break;
            case 'tickets':
                $title = 'بلاغات الطوارئ والأعطال';
                $data = FaultTicket::with(['technician'])->latest('created_at')->get();
                break;
            case 'labors':
                $title = 'العمالة الحالية في المواقع';
                $data = DailyLabor::with(['attendanceRecords' => fn($q) => $q->latest('attendance_date')->take(5)])->get();
                break;
            default:
                abort(404);
        }

        return Inertia::render('Dashboard/Details', [
            'type' => $type,
            'title' => $title,
            'items' => $data,
        ]);
    }
}
