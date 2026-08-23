<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Subcontractor extends Model
{
    use HasUuids;

    protected $table = 'subcontractors';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'name',
        'specialty',
        'contact_person',
        'phone',
        'email',
        'cr_number',
        'tax_number',
        'address',
        'rating',
        'is_active',
        'created_at',
    ];

    protected $casts = [
        'rating' => 'decimal:2',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
    ];

    public function contracts()
    {
        return $this->hasMany(SubcontractorContract::class, 'subcontractor_id');
    }
}
