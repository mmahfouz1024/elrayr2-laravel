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
        'ticket_number',
        'contract_id',
        'client_name',
        'site_address',
        'reported_by',
        'phone',
        'report_date',
        'fault_description',
        'urgency',
        'priority',
        'assigned_technician_id',
        'assigned_to',
        'status',
        'resolution_notes',
        'resolved_date',
        'created_at',
    ];

    protected $appends = [
        'priority',
        'assigned_to',
        'reported_by_client',
        'client_phone',
        'location',
    ];

    protected $casts = [
        'report_date' => 'datetime',
        'resolved_date' => 'datetime',
        'created_at' => 'datetime',
    ];

    // Priority <-> Urgency Accessors
    public function getPriorityAttribute()
    {
        return $this->attributes['urgency'] ?? 'normal';
    }

    public function setPriorityAttribute($value)
    {
        $this->attributes['urgency'] = $value;
    }

    // Assigned Technician Accessor
    public function getAssignedToAttribute()
    {
        return $this->attributes['assigned_technician_id'] ?? null;
    }

    public function setAssignedToAttribute($value)
    {
        $this->attributes['assigned_technician_id'] = $value;
    }

    // Reported By Accessor
    public function getReportedByClientAttribute()
    {
        return $this->attributes['reported_by'] ?? ($this->attributes['client_name'] ?? '');
    }

    public function setReportedByClientAttribute($value)
    {
        $this->attributes['reported_by'] = $value;
    }

    // Phone Accessor
    public function getClientPhoneAttribute()
    {
        return $this->attributes['phone'] ?? '';
    }

    public function setClientPhoneAttribute($value)
    {
        $this->attributes['phone'] = $value;
    }

    // Location Accessor
    public function getLocationAttribute()
    {
        return $this->attributes['site_address'] ?? '';
    }

    public function setLocationAttribute($value)
    {
        $this->attributes['site_address'] = $value;
    }

    public function contract()
    {
        return $this->belongsTo(MaintenanceContract::class, 'contract_id');
    }

    public function technician()
    {
        return $this->belongsTo(User::class, 'assigned_technician_id');
    }
}
