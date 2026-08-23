<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    use HasUuids;

    protected $table = 'employees';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'employee_code',
        'full_name',
        'national_id',
        'job_title',
        'department',
        'phone',
        'email',
        'basic_salary',
        'housing_allowance',
        'transport_allowance',
        'other_allowances',
        'hire_date',
        'contract_type',
        'status',
        'vacation_days_balance',
        'created_at',
    ];

    protected $casts = [
        'basic_salary' => 'decimal:2',
        'housing_allowance' => 'decimal:2',
        'transport_allowance' => 'decimal:2',
        'other_allowances' => 'decimal:2',
        'hire_date' => 'date',
        'vacation_days_balance' => 'integer',
        'created_at' => 'datetime',
    ];

    public function documents()
    {
        return $this->hasMany(EmployeeDocument::class, 'employee_id');
    }

    public function attendanceLogs()
    {
        return $this->hasMany(AttendanceLog::class, 'employee_id');
    }

    public function payrollRecords()
    {
        return $this->hasMany(PayrollRecord::class, 'employee_id');
    }
}
