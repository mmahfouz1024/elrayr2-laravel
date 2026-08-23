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
        'labor_id',
        'project_id',
        'attendance_date',
        'status',
        'hours_worked',
        'overtime_hours',
        'daily_rate',
        'calculated_wage',
        'notes',
        'recorded_by',
        'created_at',
    ];

    protected $casts = [
        'attendance_date' => 'date',
        'hours_worked' => 'decimal:2',
        'overtime_hours' => 'decimal:2',
        'daily_rate' => 'decimal:2',
        'calculated_wage' => 'decimal:2',
        'created_at' => 'datetime',
    ];

    public function labor()
    {
        return $this->belongsTo(DailyLabor::class, 'labor_id');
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
