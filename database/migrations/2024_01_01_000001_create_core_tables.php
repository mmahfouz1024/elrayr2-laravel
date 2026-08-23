<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('companies')) {
            Schema::create('companies', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('name_ar');
                $table->string('name_en')->nullable();
                $table->string('cr_number')->nullable();
                $table->string('vat_number')->nullable();
                $table->text('address')->nullable();
                $table->string('phone')->nullable();
                $table->string('email')->nullable();
                $table->text('logo_url')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('users')) {
            Schema::create('users', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('full_name');
                $table->string('email')->unique();
                $table->string('password')->nullable();
                $table->string('role')->default('engineer');
                $table->string('phone')->nullable();
                $table->text('avatar_url')->nullable();
                $table->boolean('is_active')->default(true);
                $table->rememberToken();
                $table->timestamps();
            });
        }

        if (!Schema::hasTable('system_settings')) {
            Schema::create('system_settings', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('setting_key')->unique();
                $table->text('setting_value')->nullable();
                $table->string('description')->nullable();
                $table->timestamp('updated_at')->useCurrent();
            });
        }

        if (!Schema::hasTable('user_permissions')) {
            Schema::create('user_permissions', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();
                $table->string('module');
                $table->boolean('can_view')->default(true);
                $table->boolean('can_create')->default(false);
                $table->boolean('can_edit')->default(false);
                $table->boolean('can_delete')->default(false);
                $table->boolean('can_approve')->default(false);
                $table->unique(['user_id', 'module']);
            });
        }

        if (!Schema::hasTable('approvals')) {
            Schema::create('approvals', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('module');
                $table->uuid('reference_id')->nullable();
                $table->string('title');
                $table->text('details')->nullable();
                $table->decimal('amount', 15, 2)->default(0);
                $table->foreignUuid('requested_by')->nullable()->constrained('users')->nullOnDelete();
                $table->string('status')->default('pending');
                $table->foreignUuid('approved_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamp('approved_at')->nullable();
                $table->text('rejection_reason')->nullable();
                $table->timestamp('created_at')->useCurrent();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('approvals');
        Schema::dropIfExists('user_permissions');
        Schema::dropIfExists('system_settings');
        Schema::dropIfExists('users');
        Schema::dropIfExists('companies');
    }
};
