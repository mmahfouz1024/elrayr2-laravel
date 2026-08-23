<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class MaterialRequestItem extends Model
{
    use HasUuids;

    protected $table = 'material_request_items';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'request_id',
        'item_catalog_id',
        'description',
        'unit',
        'requested_quantity',
        'approved_quantity',
        'unit_cost',
        'created_at',
    ];

    protected $casts = [
        'requested_quantity' => 'decimal:3',
        'approved_quantity' => 'decimal:3',
        'unit_cost' => 'decimal:2',
        'created_at' => 'datetime',
    ];

    public function materialRequest()
    {
        return $this->belongsTo(MaterialRequest::class, 'request_id');
    }

    public function catalogItem()
    {
        return $this->belongsTo(ItemCatalog::class, 'item_catalog_id');
    }
}
