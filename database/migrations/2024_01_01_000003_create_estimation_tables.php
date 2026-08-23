<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('items_catalog')) {
            Schema::create('items_catalog', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('code')->unique()->nullable();
                $table->string('name_ar');
                $table->string('name_en')->nullable();
                $table->string('category')->nullable();
                $table->string('unit');
                $table->decimal('standard_cost', 12, 2)->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('estimations')) {
            Schema::create('estimations', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('project_id')->nullable()->constrained('projects')->nullOnDelete();
                $table->string('tender_name');
                $table->string('tender_number')->nullable();
                $table->string('client_name')->nullable();
                $table->date('submission_date')->nullable();
                $table->string('status')->default('draft');
                $table->decimal('total_material_cost', 15, 2)->default(0);
                $table->decimal('total_labor_cost', 15, 2)->default(0);
                $table->decimal('overhead_percentage', 5, 2)->default(15);
                $table->decimal('profit_percentage', 5, 2)->default(10);
                $table->decimal('total_price', 15, 2)->default(0);
                $table->text('notes')->nullable();
                $table->foreignUuid('created_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('boq_items')) {
            Schema::create('boq_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('estimation_id')->constrained('estimations')->cascadeOnDelete();
                $table->foreignUuid('item_catalog_id')->nullable()->constrained('items_catalog')->nullOnDelete();
                $table->text('description');
                $table->string('unit');
                $table->decimal('quantity', 12, 3)->default(0);
                $table->decimal('material_unit_cost', 12, 2)->default(0);
                $table->decimal('labor_unit_cost', 12, 2)->default(0);
                $table->string('section')->nullable();
                $table->integer('order_index')->default(0);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('estimation_documents')) {
            Schema::create('estimation_documents', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('estimation_id')->constrained('estimations')->cascadeOnDelete();
                $table->string('document_name');
                $table->text('file_url');
                $table->timestamp('uploaded_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('estimation_documents');
        Schema::dropIfExists('boq_items');
        Schema::dropIfExists('estimations');
        Schema::dropIfExists('items_catalog');
    }
};
