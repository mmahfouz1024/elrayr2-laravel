<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class ItemCatalog extends Model
{
    use HasUuids;

    protected $table = 'items_catalog';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'code',
        'name_ar',
        'name_en',
        'category',
        'unit',
        'standard_cost',
        'is_active',
    ];

    protected $casts = [
        'standard_cost' => 'decimal:2',
        'is_active' => 'boolean',
    ];
}
