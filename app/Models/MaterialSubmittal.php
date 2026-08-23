<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class MaterialSubmittal extends Model
{
    use HasUuids;

    protected $table = 'material_submittals';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'submittal_number',
        'project_id',
        'item_description',
        'brand',
        'model',
        'origin',
        'submitted_date',
        'consultant_name',
        'status',
        'response_date',
        'comments',
        'submitted_by',
        'created_at',
    ];

    protected $casts = [
        'submitted_date' => 'date',
        'response_date' => 'date',
        'created_at' => 'datetime',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function submitter()
    {
        return $this->belongsTo(User::class, 'submitted_by');
    }
}
