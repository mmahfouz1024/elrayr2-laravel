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
        'project_id',
        'client_name',
        'system_type',
        'start_date',
        'end_date',
        'contract_value',
        'visits_per_year',
        'status',
        'contact_person',
        'contact_phone',
        'created_at',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'contract_value' => 'decimal:2',
        'visits_per_year' => 'integer',
        'created_at' => 'datetime',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function visits()
    {
        return $this->hasMany(MaintenanceVisit::class, 'contract_id');
    }
}
