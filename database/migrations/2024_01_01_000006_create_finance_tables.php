<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('client_ipcs')) {
            Schema::create('client_ipcs', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->string('ipc_number');
                $table->date('period_from')->nullable();
                $table->date('period_to')->nullable();
                $table->date('submission_date')->nullable();
                $table->date('approval_date')->nullable();
                $table->decimal('requested_amount', 15, 2)->default(0);
                $table->decimal('approved_amount', 15, 2)->default(0);
                $table->decimal('vat_amount', 15, 2)->default(0);
                $table->decimal('retention_deduction', 15, 2)->default(0);
                $table->decimal('advance_payment_deduction', 15, 2)->default(0);
                $table->decimal('net_approved_amount', 15, 2)->default(0);
                $table->string('status')->default('draft');
                $table->text('notes')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('client_ipc_items')) {
            Schema::create('client_ipc_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('client_ipc_id')->constrained('client_ipcs')->cascadeOnDelete();
                $table->foreignUuid('boq_item_id')->nullable()->constrained('boq_items')->nullOnDelete();
                $table->text('item_description');
                $table->string('unit');
                $table->decimal('contract_quantity', 12, 3)->default(0);
                $table->decimal('previous_quantity', 12, 3)->default(0);
                $table->decimal('current_quantity', 12, 3)->default(0);
                $table->decimal('total_quantity', 12, 3)->default(0);
                $table->decimal('unit_price', 12, 2)->default(0);
                $table->decimal('total_amount', 15, 2)->default(0);
            });
        }

        if (!Schema::hasTable('expenses')) {
            Schema::create('expenses', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->nullable()->constrained('projects')->nullOnDelete();
                $table->string('expense_category');
                $table->text('description');
                $table->decimal('amount', 15, 2)->default(0);
                $table->date('expense_date')->nullable();
                $table->string('payment_method')->nullable();
                $table->string('invoice_number')->nullable();
                $table->text('receipt_url')->nullable();
                $table->string('paid_to')->nullable();
                $table->foreignUuid('recorded_by')->nullable()->constrained('users')->nullOnDelete();
                $table->string('status')->default('approved');
                $table->foreignUuid('approved_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('petty_cash_funds')) {
            Schema::create('petty_cash_funds', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('custodian_id')->constrained('users')->cascadeOnDelete();
                $table->foreignUuid('project_id')->nullable()->constrained('projects')->nullOnDelete();
                $table->string('fund_name');
                $table->decimal('total_allocated', 15, 2)->default(0);
                $table->decimal('current_balance', 15, 2)->default(0);
                $table->string('status')->default('active');
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('petty_cash_transactions')) {
            Schema::create('petty_cash_transactions', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('fund_id')->constrained('petty_cash_funds')->cascadeOnDelete();
                $table->string('transaction_type');
                $table->decimal('amount', 15, 2)->default(0);
                $table->text('description')->nullable();
                $table->text('receipt_url')->nullable();
                $table->date('transaction_date')->nullable();
                $table->foreignUuid('approved_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('company_debts')) {
            Schema::create('company_debts', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('debt_type');
                $table->string('party_name');
                $table->foreignUuid('project_id')->nullable()->constrained('projects')->nullOnDelete();
                $table->decimal('total_amount', 15, 2)->default(0);
                $table->decimal('paid_amount', 15, 2)->default(0);
                $table->decimal('remaining_amount', 15, 2)->default(0);
                $table->date('due_date')->nullable();
                $table->string('status')->default('unpaid');
                $table->text('notes')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('company_debts');
        Schema::dropIfExists('petty_cash_transactions');
        Schema::dropIfExists('petty_cash_funds');
        Schema::dropIfExists('expenses');
        Schema::dropIfExists('client_ipc_items');
        Schema::dropIfExists('client_ipcs');
    }
};
