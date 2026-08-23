<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class SubcontractorContract extends Model
{
    use HasUuids;

    protected $table = 'subcontractor_contracts';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'subcontractor_id',
        'project_id',
        'contract_number',
        'scope_of_work',
        'contract_value',
        'start_date',
        'end_date',
        'retention_percentage',
        'advance_payment',
        'status',
        'created_at',
    ];

    protected $casts = [
        'contract_value' => 'decimal:2',
        'retention_percentage' => 'decimal:2',
        'advance_payment' => 'decimal:2',
        'start_date' => 'date',
        'end_date' => 'date',
        'created_at' => 'datetime',
    ];

    public function subcontractor()
    {
        return $this->belongsTo(Subcontractor::class, 'subcontractor_id');
    }

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function ipcs()
    {
        return $this->hasMany(SubcontractorIpc::class, 'contract_id');
    }
}
