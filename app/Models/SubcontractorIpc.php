<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class SubcontractorIpc extends Model
{
    use HasUuids;

    protected $table = 'subcontractor_ipcs';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'contract_id',
        'ipc_number',
        'period_from',
        'period_to',
        'current_work_value',
        'previous_work_value',
        'total_work_value',
        'retention_amount',
        'penalty_amount',
        'net_payable',
        'status',
        'approved_by',
        'created_at',
    ];

    protected $casts = [
        'period_from' => 'date',
        'period_to' => 'date',
        'current_work_value' => 'decimal:2',
        'previous_work_value' => 'decimal:2',
        'total_work_value' => 'decimal:2',
        'retention_amount' => 'decimal:2',
        'penalty_amount' => 'decimal:2',
        'net_payable' => 'decimal:2',
        'created_at' => 'datetime',
    ];

    public function contract()
    {
        return $this->belongsTo(SubcontractorContract::class, 'contract_id');
    }

    public function approver()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }
}
