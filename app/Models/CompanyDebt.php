<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class CompanyDebt extends Model
{
    use HasUuids;

    protected $table = 'company_debts';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'creditor_name',
        'party_name',
        'debt_type',
        'subcontractor_id',
        'project_id',
        'amount',
        'total_amount',
        'paid_amount',
        'remaining_amount',
        'due_date',
        'status',
        'notes',
        'created_at',
        'updated_at',
    ];

    protected $appends = [
        'party_name',
        'total_amount',
        'remaining_amount',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'paid_amount' => 'decimal:2',
        'due_date' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function getPartyNameAttribute()
    {
        return $this->attributes['creditor_name'] ?? '';
    }

    public function setPartyNameAttribute($v)
    {
        $this->attributes['creditor_name'] = $v;
    }

    public function getTotalAmountAttribute()
    {
        return $this->attributes['amount'] ?? 0;
    }

    public function setTotalAmountAttribute($v)
    {
        $this->attributes['amount'] = $v;
    }

    public function getRemainingAmountAttribute()
    {
        $total = (float) ($this->attributes['amount'] ?? 0);
        $paid = (float) ($this->attributes['paid_amount'] ?? 0);
        return max(0, $total - $paid);
    }

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }
}
