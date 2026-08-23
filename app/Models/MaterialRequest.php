<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class MaterialRequest extends Model
{
    use HasUuids;

    protected $table = 'material_requests';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'request_number',
        'project_id',
        'warehouse_id',
        'requested_by',
        'request_date',
        'required_date',
        'status',
        'priority',
        'approved_by',
        'approval_date',
        'notes',
        'created_at',
    ];

    protected $casts = [
        'request_date' => 'date',
        'required_date' => 'date',
        'approval_date' => 'date',
        'created_at' => 'datetime',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function warehouse()
    {
        return $this->belongsTo(Warehouse::class, 'warehouse_id');
    }

    public function requester()
    {
        return $this->belongsTo(User::class, 'requested_by');
    }

    public function approver()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function items()
    {
        return $this->hasMany(MaterialRequestItem::class, 'request_id');
    }
}
