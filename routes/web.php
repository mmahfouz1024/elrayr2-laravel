<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\EstimationController;
use App\Http\Controllers\ProcurementController;
use App\Http\Controllers\LaborController;
use App\Http\Controllers\SubcontractorController;
use App\Http\Controllers\FinanceController;
use App\Http\Controllers\MaintenanceController;
use App\Http\Controllers\HrController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\ApprovalController;

// Authentication
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login'])->name('login.post');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Root redirect
Route::get('/', function () {
    return redirect()->route('dashboard');
});

// Main ERP Routes
Route::prefix('')->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/dashboard/details/{type}', [DashboardController::class, 'details'])->name('dashboard.details');

    // Projects
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
    Route::get('/projects/{id}', [ProjectController::class, 'show'])->name('projects.show');
    Route::put('/projects/{id}', [ProjectController::class, 'update'])->name('projects.update');
    Route::post('/projects/{id}/phases/{phaseId}', [ProjectController::class, 'updatePhase'])->name('projects.phases.update');
    Route::post('/projects/{id}/documents', [ProjectController::class, 'uploadDocument'])->name('projects.documents.upload');

    // Estimation & BOQ
    Route::get('/estimation', [EstimationController::class, 'index'])->name('estimation.index');
    Route::post('/estimation', [EstimationController::class, 'store'])->name('estimation.store');
    Route::get('/estimation/{id}', [EstimationController::class, 'show'])->name('estimation.show');

    // Procurement & Warehouses
    Route::get('/procurement', [ProcurementController::class, 'index'])->name('procurement.index');
    Route::post('/procurement/requests', [ProcurementController::class, 'storeRequest'])->name('procurement.requests.store');
    Route::post('/procurement/submittals', [ProcurementController::class, 'storeSubmittal'])->name('procurement.submittals.store');

    // Labor & Daily Attendance
    Route::get('/labor', [LaborController::class, 'index'])->name('labor.index');
    Route::post('/labor', [LaborController::class, 'storeLabor'])->name('labor.store');
    Route::post('/labor/attendance', [LaborController::class, 'recordAttendance'])->name('labor.attendance.record');

    // Subcontractors
    Route::get('/subcontractors', [SubcontractorController::class, 'index'])->name('subcontractors.index');
    Route::post('/subcontractors', [SubcontractorController::class, 'storeSubcontractor'])->name('subcontractors.store');
    Route::post('/subcontractors/contracts', [SubcontractorController::class, 'storeContract'])->name('subcontractors.contracts.store');
    Route::post('/subcontractors/ipcs', [SubcontractorController::class, 'storeIpc'])->name('subcontractors.ipcs.store');

    // Finance & Accounting
    Route::get('/finance', [FinanceController::class, 'index'])->name('finance.index');
    Route::post('/finance/ipcs', [FinanceController::class, 'storeClientIpc'])->name('finance.ipcs.store');
    Route::post('/finance/expenses', [FinanceController::class, 'storeExpense'])->name('finance.expenses.store');
    Route::post('/finance/petty-cash', [FinanceController::class, 'storePettyCashTransaction'])->name('finance.petty-cash.store');

    // Maintenance & Fault Tickets
    Route::get('/maintenance', [MaintenanceController::class, 'index'])->name('maintenance.index');
    Route::post('/maintenance/contracts', [MaintenanceController::class, 'storeContract'])->name('maintenance.contracts.store');
    Route::post('/maintenance/tickets', [MaintenanceController::class, 'storeTicket'])->name('maintenance.tickets.store');
    Route::post('/maintenance/tickets/{id}/resolve', [MaintenanceController::class, 'resolveTicket'])->name('maintenance.tickets.resolve');

    // HR & Personnel
    Route::get('/hr', [HrController::class, 'index'])->name('hr.index');
    Route::post('/hr/employees', [HrController::class, 'storeEmployee'])->name('hr.employees.store');
    Route::get('/hr/employees/{id}', [HrController::class, 'show'])->name('hr.employees.show');

    // Settings
    Route::get('/settings', [SettingsController::class, 'index'])->name('settings.index');
    Route::post('/settings/company', [SettingsController::class, 'updateCompany'])->name('settings.company.update');
    Route::post('/settings/defaults', [SettingsController::class, 'updateDefaults'])->name('settings.defaults.update');
    Route::post('/settings/users', [SettingsController::class, 'storeUser'])->name('settings.users.store');

    // Approvals
    Route::post('/approvals/{id}/approve', [ApprovalController::class, 'approve'])->name('approvals.approve');
    Route::post('/approvals/{id}/reject', [ApprovalController::class, 'reject'])->name('approvals.reject');
});
