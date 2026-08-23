<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('subcontractors')) {
            Schema::create('subcontractors', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('name');
                $table->string('specialty')->nullable();
                $table->string('contact_person')->nullable();
                $table->string('phone')->nullable();
                $table->string('email')->nullable();
                $table->string('cr_number')->nullable();
                $table->string('tax_number')->nullable();
                $table->text('address')->nullable();
                $table->decimal('rating', 3, 2)->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('subcontractor_contracts')) {
            Schema::create('subcontractor_contracts', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('subcontractor_id')->constrained('subcontractors')->cascadeOnDelete();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->string('contract_number');
                $table->text('scope_of_work')->nullable();
                $table->decimal('contract_value', 15, 2)->default(0);
                $table->date('start_date')->nullable();
                $table->date('end_date')->nullable();
                $table->decimal('retention_percentage', 5, 2)->default(5);
                $table->decimal('advance_payment', 15, 2)->default(0);
                $table->string('status')->default('active');
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('subcontractor_ipcs')) {
            Schema::create('subcontractor_ipcs', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('contract_id')->constrained('subcontractor_contracts')->cascadeOnDelete();
                $table->string('ipc_number');
                $table->date('period_from')->nullable();
                $table->date('period_to')->nullable();
                $table->decimal('current_work_value', 15, 2)->default(0);
                $table->decimal('previous_work_value', 15, 2)->default(0);
                $table->decimal('total_work_value', 15, 2)->default(0);
                $table->decimal('retention_amount', 15, 2)->default(0);
                $table->decimal('penalty_amount', 15, 2)->default(0);
                $table->decimal('net_payable', 15, 2)->default(0);
                $table->string('status')->default('draft');
                $table->foreignUuid('approved_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('daily_labor')) {
            Schema::create('daily_labor', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('worker_name');
                $table->string('national_id')->nullable();
                $table->string('craft');
                $table->decimal('daily_wage', 10, 2)->default(0);
                $table->string('phone')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('labor_attendance')) {
            Schema::create('labor_attendance', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('labor_id')->constrained('daily_labor')->cascadeOnDelete();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->date('attendance_date');
                $table->string('status')->default('present');
                $table->decimal('hours_worked', 4, 2)->default(8);
                $table->decimal('overtime_hours', 4, 2)->default(0);
                $table->decimal('daily_rate', 10, 2)->default(0);
                $table->decimal('calculated_wage', 10, 2)->default(0);
                $table->text('notes')->nullable();
                $table->foreignUuid('recorded_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('created_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('labor_attendance');
        Schema::dropIfExists('daily_labor');
        Schema::dropIfExists('subcontractor_ipcs');
        Schema::dropIfExists('subcontractor_contracts');
        Schema::dropIfExists('subcontractors');
    }
};
