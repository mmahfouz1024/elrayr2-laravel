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
        'name',
        'worker_name',
        'nationality',
        'skill',
        'craft',
        'id_number',
        'national_id',
        'phone',
        'daily_rate',
        'daily_wage',
        'notes',
        'is_active',
        'created_at',
    ];

    protected $appends = [
        'worker_name',
        'craft',
        'daily_wage',
        'national_id',
    ];

    protected $casts = [
        'daily_rate' => 'decimal:2',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
    ];

    public function getWorkerNameAttribute()
    {
        return $this->attributes['name'] ?? '';
    }

    public function setWorkerNameAttribute($v)
    {
        $this->attributes['name'] = $v;
    }

    public function getCraftAttribute()
    {
        return $this->attributes['skill'] ?? '';
    }

    public function setCraftAttribute($v)
    {
        $this->attributes['skill'] = $v;
    }

    public function getDailyWageAttribute()
    {
        return $this->attributes['daily_rate'] ?? 0;
    }

    public function setDailyWageAttribute($v)
    {
        $this->attributes['daily_rate'] = $v;
    }

    public function getNationalIdAttribute()
    {
        return $this->attributes['id_number'] ?? '';
    }

    public function setNationalIdAttribute($v)
    {
        $this->attributes['id_number'] = $v;
    }

    public function attendanceRecords()
    {
        return $this->hasMany(LaborAttendance::class, 'worker_id');
    }
}
