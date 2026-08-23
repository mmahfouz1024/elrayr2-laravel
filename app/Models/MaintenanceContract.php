<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class MaintenanceContract extends Model
{
    use HasUuids;

    protected $table = 'maintenance_contracts';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'contract_number',
        'project_id',
        'client_name',
        'client_contact',
        'contact_person',
        'client_phone',
        'contact_phone',
        'site_address',
        'system_type',
        'start_date',
        'end_date',
        'annual_value',
        'contract_value',
        'visit_frequency',
        'visits_per_year',
        'status',
        'notes',
        'created_at',
    ];

    protected $appends = [
        'contract_value',
        'visits_per_year',
        'contact_person',
        'contact_phone',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'annual_value' => 'decimal:2',
        'created_at' => 'datetime',
    ];

    public function getContractValueAttribute()
    {
        return $this->attributes['annual_value'] ?? 0;
    }

    public function setContractValueAttribute($v)
    {
        $this->attributes['annual_value'] = $v;
    }

    public function getContactPersonAttribute()
    {
        return $this->attributes['client_contact'] ?? '';
    }

    public function setContactPersonAttribute($v)
    {
        $this->attributes['client_contact'] = $v;
    }

    public function getContactPhoneAttribute()
    {
        return $this->attributes['client_phone'] ?? '';
    }

    public function setContactPhoneAttribute($v)
    {
        $this->attributes['client_phone'] = $v;
    }

    public function getVisitsPerYearAttribute()
    {
        return 4;
    }

    public function setVisitsPerYearAttribute($v)
    {
        $this->attributes['visit_frequency'] = "{$v} visits/year";
    }

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function visits()
    {
        return $this->hasMany(MaintenanceVisit::class, 'contract_id');
    }
}
