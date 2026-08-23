<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class PettyCashFund extends Model
{
    use HasUuids;

    protected $table = 'petty_cash_funds';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'custodian_id',
        'project_id',
        'fund_name',
        'total_allocated',
        'current_balance',
        'status',
        'created_at',
    ];

    protected $casts = [
        'total_allocated' => 'decimal:2',
        'current_balance' => 'decimal:2',
        'created_at' => 'datetime',
    ];

    public function custodian()
    {
        return $this->belongsTo(User::class, 'custodian_id');
    }

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function transactions()
    {
        return $this->hasMany(PettyCashTransaction::class, 'fund_id');
    }
}
