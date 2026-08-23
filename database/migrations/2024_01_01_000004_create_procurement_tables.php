<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('warehouses')) {
            Schema::create('warehouses', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('name');
                $table->foreignUuid('project_id')->nullable()->constrained('projects')->nullOnDelete();
                $table->string('location')->nullable();
                $table->foreignUuid('keeper_id')->nullable()->constrained('users')->nullOnDelete();
                $table->boolean('is_active')->default(true);
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('material_requests')) {
            Schema::create('material_requests', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('request_number')->unique();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->foreignUuid('warehouse_id')->nullable()->constrained('warehouses')->nullOnDelete();
                $table->foreignUuid('requested_by')->nullable()->constrained('users')->nullOnDelete();
                $table->date('request_date')->nullable();
                $table->date('required_date')->nullable();
                $table->string('status')->default('pending');
                $table->string('priority')->default('normal');
                $table->foreignUuid('approved_by')->nullable()->constrained('users')->nullOnDelete();
                $table->date('approval_date')->nullable();
                $table->text('notes')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('material_request_items')) {
            Schema::create('material_request_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('request_id')->constrained('material_requests')->cascadeOnDelete();
                $table->foreignUuid('item_catalog_id')->nullable()->constrained('items_catalog')->nullOnDelete();
                $table->text('description');
                $table->string('unit');
                $table->decimal('requested_quantity', 12, 3)->default(0);
                $table->decimal('approved_quantity', 12, 3)->nullable();
                $table->decimal('unit_cost', 12, 2)->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('material_submittals')) {
            Schema::create('material_submittals', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('submittal_number')->unique();
                $table->foreignUuid('project_id')->constrained('projects')->cascadeOnDelete();
                $table->text('item_description');
                $table->string('brand')->nullable();
                $table->string('model')->nullable();
                $table->string('origin')->nullable();
                $table->date('submitted_date')->nullable();
                $table->string('consultant_name')->nullable();
                $table->string('status')->default('pending');
                $table->date('response_date')->nullable();
                $table->text('comments')->nullable();
                $table->foreignUuid('submitted_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('inventory_items')) {
            Schema::create('inventory_items', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('warehouse_id')->constrained('warehouses')->cascadeOnDelete();
                $table->foreignUuid('item_catalog_id')->nullable()->constrained('items_catalog')->nullOnDelete();
                $table->string('item_code')->nullable();
                $table->text('description');
                $table->string('unit');
                $table->decimal('current_quantity', 12, 3)->default(0);
                $table->decimal('min_quantity', 12, 3)->default(0);
                $table->decimal('unit_cost', 12, 2)->default(0);
                $table->decimal('sale_price', 12, 2)->default(0);
                $table->string('location_in_warehouse')->nullable();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('inventory_transactions')) {
            Schema::create('inventory_transactions', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('warehouse_id')->constrained('warehouses')->cascadeOnDelete();
                $table->foreignUuid('item_id')->constrained('inventory_items')->cascadeOnDelete();
                $table->string('transaction_type');
                $table->decimal('quantity', 12, 3);
                $table->decimal('unit_cost', 12, 2)->default(0);
                $table->decimal('total_cost', 12, 2)->default(0);
                $table->string('reference_type')->nullable();
                $table->uuid('reference_id')->nullable();
                $table->text('notes')->nullable();
                $table->foreignUuid('performed_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('created_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('inventory_transactions');
        Schema::dropIfExists('inventory_items');
        Schema::dropIfExists('material_submittals');
        Schema::dropIfExists('material_request_items');
        Schema::dropIfExists('material_requests');
        Schema::dropIfExists('warehouses');
    }
};
