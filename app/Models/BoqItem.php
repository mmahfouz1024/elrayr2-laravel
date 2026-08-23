<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class BoqItem extends Model
{
    use HasUuids;

    protected $table = 'boq_items';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'estimation_id',
        'item_catalog_id',
        'description',
        'unit',
        'quantity',
        'material_unit_cost',
        'labor_unit_cost',
        'section',
        'order_index',
    ];

    protected $casts = [
        'quantity' => 'decimal:3',
        'material_unit_cost' => 'decimal:2',
        'labor_unit_cost' => 'decimal:2',
        'total_material_cost' => 'decimal:2',
        'total_labor_cost' => 'decimal:2',
        'order_index' => 'integer',
    ];

    public function estimation()
    {
        return $this->belongsTo(Estimation::class, 'estimation_id');
    }

    public function catalogItem()
    {
        return $this->belongsTo(ItemCatalog::class, 'item_catalog_id');
    }
}
