<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class InventoryItem extends Model
{
    use HasUuids;

    protected $table = 'inventory_items';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'warehouse_id',
        'item_catalog_id',
        'item_code',
        'description',
        'unit',
        'current_quantity',
        'min_quantity',
        'unit_cost',
        'sale_price',
        'location_in_warehouse',
    ];

    protected $casts = [
        'current_quantity' => 'decimal:3',
        'min_quantity' => 'decimal:3',
        'unit_cost' => 'decimal:2',
        'sale_price' => 'decimal:2',
    ];

    public function warehouse()
    {
        return $this->belongsTo(Warehouse::class, 'warehouse_id');
    }

    public function catalogItem()
    {
        return $this->belongsTo(ItemCatalog::class, 'item_catalog_id');
    }
}
