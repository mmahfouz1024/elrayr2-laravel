<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class FaultTicket extends Model
{
    use HasUuids;

    protected $table = 'fault_tickets';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'project_id',
        'reported_by_client',
        'client_phone',
        'system_type',
        'location',
        'fault_description',
        'priority',
        'status',
        'assigned_to',
        'resolved_at',
        'resolution_notes',
        'created_at',
    ];

    protected $casts = [
        'resolved_at' => 'datetime',
        'created_at' => 'datetime',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function technician()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }
}
