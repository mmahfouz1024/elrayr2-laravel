<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class LaborAttendance extends Model
{
    use HasUuids;

    protected $table = 'labor_attendance';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'worker_id',
        'labor_id',
        'project_id',
        'attendance_date',
        'is_present',
        'status',
        'hours_worked',
        'overtime_hours',
        'daily_rate',
        'overtime_rate',
        'total_pay',
        'calculated_wage',
        'notes',
        'recorded_by',
        'created_at',
    ];

    protected $appends = [
        'labor_id',
        'status',
        'calculated_wage',
    ];

    protected $casts = [
        'attendance_date' => 'date',
        'is_present' => 'boolean',
        'hours_worked' => 'decimal:2',
        'overtime_hours' => 'decimal:2',
        'daily_rate' => 'decimal:2',
        'total_pay' => 'decimal:2',
        'created_at' => 'datetime',
    ];

    public function getLaborIdAttribute()
    {
        return $this->attributes['worker_id'] ?? null;
    }

    public function setLaborIdAttribute($v)
    {
        $this->attributes['worker_id'] = $v;
    }

    public function getStatusAttribute()
    {
        return ($this->attributes['is_present'] ?? true) ? 'present' : 'absent';
    }

    public function setStatusAttribute($v)
    {
        $this->attributes['is_present'] = ($v === 'present' || $v === '1' || $v === true);
    }

    public function getCalculatedWageAttribute()
    {
        return $this->attributes['total_pay'] ?? 0;
    }

    public function setCalculatedWageAttribute($v)
    {
        $this->attributes['total_pay'] = $v;
    }

    public function labor()
    {
        return $this->belongsTo(DailyLabor::class, 'worker_id');
    }

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function recorder()
    {
        return $this->belongsTo(User::class, 'recorded_by');
    }
}
