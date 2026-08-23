<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    use HasUuids;

    protected $table = 'companies';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'name_ar',
        'name_en',
        'cr_number',
        'vat_number',
        'address',
        'phone',
        'email',
        'logo_url',
    ];
}
