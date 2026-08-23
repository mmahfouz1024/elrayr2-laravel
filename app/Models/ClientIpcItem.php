<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class ClientIpcItem extends Model
{
    use HasUuids;

    protected $table = 'client_ipc_items';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'client_ipc_id',
        'boq_item_id',
        'item_description',
        'unit',
        'contract_quantity',
        'previous_quantity',
        'current_quantity',
        'total_quantity',
        'unit_price',
        'total_amount',
    ];

    protected $casts = [
        'contract_quantity' => 'decimal:3',
        'previous_quantity' => 'decimal:3',
        'current_quantity' => 'decimal:3',
        'total_quantity' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'total_amount' => 'decimal:2',
    ];

    public function ipc()
    {
        return $this->belongsTo(ClientIpc::class, 'client_ipc_id');
    }

    public function boqItem()
    {
        return $this->belongsTo(BoqItem::class, 'boq_item_id');
    }
}
