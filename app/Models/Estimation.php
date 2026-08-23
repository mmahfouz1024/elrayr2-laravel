<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Estimation extends Model
{
    use HasUuids;

    protected $table = 'estimations';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'project_id',
        'tender_name',
        'tender_number',
        'client_name',
        'submission_date',
        'status',
        'total_material_cost',
        'total_labor_cost',
        'overhead_percentage',
        'profit_percentage',
        'total_price',
        'notes',
        'created_by',
    ];

    protected $casts = [
        'submission_date' => 'date',
        'total_material_cost' => 'decimal:2',
        'total_labor_cost' => 'decimal:2',
        'overhead_percentage' => 'decimal:2',
        'profit_percentage' => 'decimal:2',
        'total_price' => 'decimal:2',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function boqItems()
    {
        return $this->hasMany(BoqItem::class, 'estimation_id')->orderBy('order_index');
    }

    public function documents()
    {
        return $this->hasMany(EstimationDocument::class, 'estimation_id');
    }
}
