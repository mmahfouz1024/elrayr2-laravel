<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('projects')) {
            Schema::create('projects', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('name');
                $table->string('code')->unique();
                $table->string('client_name');
                $table->string('client_contact')->nullable();
                $table->string('location')->nullable();
                $table->date('start_date')->nullable();
                $table->date('end_date')->nullable();
                $table->decimal('contract_value', 15, 2)->default(0);
                $table->string('payment_type')->default('once');
                $table->string('status')->default('active');
                $table->foreignUuid('project_manager_id')->nullable()->constrained('users')->nullOnDelete();
                $table->foreignUuid('site_engineer_id')->nullable()->constrained('users')->nullOnDelete();
                $table->text('description')->nullable();
                $table->decimal('latitude', 10, 7)->nullable();
                $table->decimal('longitude', 10, 7)->nullable();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('project_documents')) {
            Schema::create('project_documents', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->string('document_name');
                $table->text('file_url');
                $table->timestamp('uploaded_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('project_phases')) {
            Schema::create('project_phases', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->string('phase_name');
                $table->string('phase_type')->nullable();
                $table->text('description')->nullable();
                $table->date('planned_start')->nullable();
                $table->date('planned_end')->nullable();
                $table->date('actual_start')->nullable();
                $table->date('actual_end')->nullable();
                $table->decimal('planned_progress', 5, 2)->default(0);
                $table->decimal('actual_progress', 5, 2)->default(0);
                $table->decimal('weight_percentage', 5, 2)->default(0);
                $table->integer('order_index')->default(0);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('project_progress')) {
            Schema::create('project_progress', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->foreignUuid('phase_id')->nullable()->constrained('project_phases')->nullOnDelete();
                $table->date('report_date');
                $table->decimal('planned_percentage', 5, 2)->nullable();
                $table->decimal('actual_percentage', 5, 2)->nullable();
                $table->text('notes')->nullable();
                $table->foreignUuid('reported_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('created_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('project_progress');
        Schema::dropIfExists('project_phases');
        Schema::dropIfExists('project_documents');
        Schema::dropIfExists('projects');
    }
};
