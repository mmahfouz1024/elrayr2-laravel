<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class DailyLabor extends Model
{
    use HasUuids;

    protected $table = 'daily_labor';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'worker_name',
        'national_id',
        'craft',
        'daily_wage',
        'phone',
        'is_active',
        'created_at',
    ];

    protected $casts = [
        'daily_wage' => 'decimal:2',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
    ];

    public function attendanceRecords()
    {
        return $this->hasMany(LaborAttendance::class, 'labor_id');
    }
}
