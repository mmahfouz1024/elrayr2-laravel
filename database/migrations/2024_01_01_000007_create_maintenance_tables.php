<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('maintenance_contracts')) {
            Schema::create('maintenance_contracts', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->nullable()->constrained('projects')->nullOnDelete();
                $table->string('client_name');
                $table->string('system_type');
                $table->date('start_date')->nullable();
                $table->date('end_date')->nullable();
                $table->decimal('contract_value', 15, 2)->default(0);
                $table->integer('visits_per_year')->default(4);
                $table->string('status')->default('active');
                $table->string('contact_person')->nullable();
                $table->string('contact_phone')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('maintenance_visits')) {
            Schema::create('maintenance_visits', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('contract_id')->constrained('maintenance_contracts')->cascadeOnDelete();
                $table->date('scheduled_date');
                $table->date('actual_date')->nullable();
                $table->foreignUuid('engineer_id')->nullable()->constrained('users')->nullOnDelete();
                $table->string('visit_type')->default('periodic');
                $table->string('status')->default('scheduled');
                $table->jsonb('checklist_results')->nullable();
                $table->text('notes')->nullable();
                $table->text('report_url')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('fault_tickets')) {
            Schema::create('fault_tickets', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->nullable()->constrained('projects')->nullOnDelete();
                $table->string('reported_by_client');
                $table->string('client_phone')->nullable();
                $table->string('system_type')->nullable();
                $table->string('location')->nullable();
                $table->text('fault_description');
                $table->string('priority')->default('normal');
                $table->string('status')->default('open');
                $table->foreignUuid('assigned_to')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('resolved_at')->nullable();
                $table->text('resolution_notes')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('fault_tickets');
        Schema::dropIfExists('maintenance_visits');
        Schema::dropIfExists('maintenance_contracts');
    }
};
