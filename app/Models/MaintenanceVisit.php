<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class MaintenanceVisit extends Model
{
    use HasUuids;

    protected $table = 'maintenance_visits';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'contract_id',
        'scheduled_date',
        'actual_date',
        'engineer_id',
        'visit_type',
        'status',
        'checklist_results',
        'notes',
        'report_url',
        'created_at',
    ];

    protected $casts = [
        'scheduled_date' => 'date',
        'actual_date' => 'date',
        'checklist_results' => 'array',
        'created_at' => 'datetime',
    ];

    public function contract()
    {
        return $this->belongsTo(MaintenanceContract::class, 'contract_id');
    }

    public function engineer()
    {
        return $this->belongsTo(User::class, 'engineer_id');
    }
}
