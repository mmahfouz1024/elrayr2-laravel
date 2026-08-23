<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class ClientIpc extends Model
{
    use HasUuids;

    protected $table = 'client_ipcs';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'project_id',
        'ipc_number',
        'period_from',
        'period_to',
        'submission_date',
        'approval_date',
        'requested_amount',
        'approved_amount',
        'vat_amount',
        'retention_deduction',
        'advance_payment_deduction',
        'net_approved_amount',
        'status',
        'notes',
        'created_at',
    ];

    protected $casts = [
        'period_from' => 'date',
        'period_to' => 'date',
        'submission_date' => 'date',
        'approval_date' => 'date',
        'requested_amount' => 'decimal:2',
        'approved_amount' => 'decimal:2',
        'vat_amount' => 'decimal:2',
        'retention_deduction' => 'decimal:2',
        'advance_payment_deduction' => 'decimal:2',
        'net_approved_amount' => 'decimal:2',
        'created_at' => 'datetime',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function items()
    {
        return $this->hasMany(ClientIpcItem::class, 'client_ipc_id');
    }
}
