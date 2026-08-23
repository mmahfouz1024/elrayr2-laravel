<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\ClientIpc;
use App\Models\Expense;
use App\Models\PettyCashFund;
use App\Models\PettyCashTransaction;
use App\Models\CompanyDebt;
use App\Models\Project;
use App\Models\SystemSetting;
use Illuminate\Support\Facades\DB;

class FinanceController extends Controller
{
    public function index()
    {
        $clientIpcs = ClientIpc::with('project')->latest('created_at')->get();
        $expenses = Expense::with(['project', 'recorder', 'approver'])->latest('created_at')->get();
        $pettyCashFunds = PettyCashFund::with(['custodian', 'project', 'transactions'])->get();
        $debts = CompanyDebt::with('project')->latest('created_at')->get();
        $projects = Project::where('status', 'active')->orderBy('name')->get(['id', 'name', 'code']);

        // Summary
        $totalIncome = ClientIpc::where('status', 'paid')->sum('net_approved_amount');
        $totalExpenses = Expense::where('status', 'approved')->sum('amount');
        
        $totalDebtsReceivable = 0;
        $totalDebtsPayable = 0;
        try {
            $totalDebtsReceivable = CompanyDebt::where('debt_type', 'receivable')
                ->sum(DB::raw('COALESCE(amount, 0) - COALESCE(paid_amount, 0)'));
            $totalDebtsPayable = CompanyDebt::where('debt_type', 'payable')
                ->sum(DB::raw('COALESCE(amount, 0) - COALESCE(paid_amount, 0)'));
        } catch (\Throwable $e) {
            // fallback
        }

        return Inertia::render('Finance/Index', [
            'client_ipcs' => $clientIpcs,
            'expenses' => $expenses,
            'petty_cash_funds' => $pettyCashFunds,
            'debts' => $debts,
            'projects' => $projects,
            'summary' => [
                'total_income' => (float) $totalIncome,
                'total_expenses' => (float) $totalExpenses,
                'net_cash_flow' => (float) ($totalIncome - $totalExpenses),
                'debts_receivable' => (float) $totalDebtsReceivable,
                'debts_payable' => (float) $totalDebtsPayable,
            ],
        ]);
    }

    public function storeClientIpc(Request $request)
    {
        $validated = $request->validate([
            'project_id' => ['required', 'exists:projects,id'],
            'ipc_number' => ['required', 'string'],
            'period_from' => ['nullable', 'date'],
            'period_to' => ['nullable', 'date'],
            'requested_amount' => ['required', 'numeric', 'min:0'],
            'approved_amount' => ['nullable', 'numeric', 'min:0'],
            'status' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
        ]);

        $approvedAmount = (float) ($validated['approved_amount'] ?? $validated['requested_amount']);
        $vatPct = (float) SystemSetting::getVal('vat_percentage', 14);
        $retentionPct = (float) SystemSetting::getVal('retention_percentage', 5);

        $vatAmount = $approvedAmount * ($vatPct / 100);
        $retentionDeduction = $approvedAmount * ($retentionPct / 100);
        $netApproved = ($approvedAmount + $vatAmount) - $retentionDeduction;

        ClientIpc::create([
            'project_id' => $validated['project_id'],
            'ipc_number' => $validated['ipc_number'],
            'period_from' => $validated['period_from'] ?? null,
            'period_to' => $validated['period_to'] ?? null,
            'submission_date' => now()->toDateString(),
            'approval_date' => now()->toDateString(),
            'requested_amount' => $validated['requested_amount'],
            'approved_amount' => $approvedAmount,
            'vat_amount' => $vatAmount,
            'retention_deduction' => $retentionDeduction,
            'net_approved_amount' => $netApproved,
            'status' => $validated['status'] ?? 'submitted',
            'notes' => $validated['notes'] ?? null,
        ]);

        return back()->with('success', 'تم حفظ مستخلص المالك وحساب الضرائب والاستقطاعات بنجاح');
    }

    public function storeExpense(Request $request)
    {
        $validated = $request->validate([
            'project_id' => ['nullable', 'exists:projects,id'],
            'expense_category' => ['required', 'string'],
            'description' => ['required', 'string'],
            'amount' => ['required', 'numeric', 'min:0'],
            'expense_date' => ['nullable', 'date'],
            'payment_method' => ['nullable', 'string'],
            'invoice_number' => ['nullable', 'string'],
            'paid_to' => ['nullable', 'string'],
        ]);

        Expense::create([
            ...$validated,
            'expense_date' => $validated['expense_date'] ?? now()->toDateString(),
            'recorded_by' => $request->user()?->id,
            'status' => 'approved',
            'approved_by' => $request->user()?->id,
        ]);

        return back()->with('success', 'تم تسجيل المصروف المالي بنجاح');
    }

    public function storePettyCashTransaction(Request $request)
    {
        $validated = $request->validate([
            'fund_id' => ['required', 'exists:petty_cash_funds,id'],
            'transaction_type' => ['required', 'in:expense,deposit'],
            'amount' => ['required', 'numeric', 'min:0'],
            'description' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($validated, $request) {
            $fund = PettyCashFund::findOrFail($validated['fund_id']);
            $amount = (float) $validated['amount'];

            if ($validated['transaction_type'] === 'expense') {
                $fund->decrement('current_balance', $amount);
            } else {
                $fund->increment('current_balance', $amount);
            }

            PettyCashTransaction::create([
                'fund_id' => $fund->id,
                'transaction_type' => $validated['transaction_type'],
                'amount' => $amount,
                'description' => $validated['description'] ?? null,
                'transaction_date' => now()->toDateString(),
                'approved_by' => $request->user()?->id,
            ]);
        });

        return back()->with('success', 'تم تسجيل حركة العهدة النقدية بنجاح');
    }
}
