<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('employees')) {
            Schema::create('employees', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('employee_code')->unique();
                $table->string('full_name');
                $table->string('national_id')->nullable();
                $table->string('job_title');
                $table->string('department')->nullable();
                $table->string('phone')->nullable();
                $table->string('email')->nullable();
                $table->decimal('basic_salary', 12, 2)->default(0);
                $table->decimal('housing_allowance', 12, 2)->default(0);
                $table->decimal('transport_allowance', 12, 2)->default(0);
                $table->decimal('other_allowances', 12, 2)->default(0);
                $table->date('hire_date')->nullable();
                $table->string('contract_type')->default('full_time');
                $table->string('status')->default('active');
                $table->integer('vacation_days_balance')->default(21);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('employee_documents')) {
            Schema::create('employee_documents', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('employee_id')->constrained('employees')->cascadeOnDelete();
                $table->string('document_type');
                $table->string('document_name');
                $table->text('file_url');
                $table->date('expiry_date')->nullable();
                $table->timestamp('uploaded_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('attendance_logs')) {
            Schema::create('attendance_logs', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('employee_id')->constrained('employees')->cascadeOnDelete();
                $table->date('log_date');
                $table->time('check_in')->nullable();
                $table->time('check_out')->nullable();
                $table->string('status')->default('present');
                $table->decimal('work_hours', 4, 2)->default(8);
                $table->decimal('overtime_hours', 4, 2)->default(0);
                $table->text('notes')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('payroll_records')) {
            Schema::create('payroll_records', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('employee_id')->constrained('employees')->cascadeOnDelete();
                $table->string('payroll_month');
                $table->decimal('basic_salary', 12, 2)->default(0);
                $table->decimal('allowances', 12, 2)->default(0);
                $table->decimal('overtime_amount', 12, 2)->default(0);
                $table->decimal('bonuses', 12, 2)->default(0);
                $table->decimal('deductions', 12, 2)->default(0);
                $table->decimal('penalties', 12, 2)->default(0);
                $table->decimal('net_salary', 12, 2)->default(0);
                $table->string('payment_status')->default('pending');
                $table->date('payment_date')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('contact_requests')) {
            Schema::create('contact_requests', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('name');
                $table->string('email');
                $table->string('phone')->nullable();
                $table->string('company')->nullable();
                $table->text('message');
                $table->string('status')->default('new');
                $table->timestamp('created_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('contact_requests');
        Schema::dropIfExists('payroll_records');
        Schema::dropIfExists('attendance_logs');
        Schema::dropIfExists('employee_documents');
        Schema::dropIfExists('employees');
    }
};
