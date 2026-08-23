<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class EmployeeDocument extends Model
{
    use HasUuids;

    protected $table = 'employee_documents';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'employee_id',
        'document_type',
        'document_name',
        'file_url',
        'expiry_date',
        'uploaded_at',
    ];

    protected $casts = [
        'expiry_date' => 'date',
        'uploaded_at' => 'datetime',
    ];

    public function employee()
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }
}
