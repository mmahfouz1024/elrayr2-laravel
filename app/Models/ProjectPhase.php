<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class ProjectPhase extends Model
{
    use HasUuids;

    protected $table = 'project_phases';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'project_id',
        'phase_name',
        'phase_type',
        'description',
        'planned_start',
        'planned_end',
        'actual_start',
        'actual_end',
        'planned_progress',
        'actual_progress',
        'weight_percentage',
        'order_index',
    ];

    protected $casts = [
        'planned_start' => 'date',
        'planned_end' => 'date',
        'actual_start' => 'date',
        'actual_end' => 'date',
        'planned_progress' => 'decimal:2',
        'actual_progress' => 'decimal:2',
        'weight_percentage' => 'decimal:2',
        'order_index' => 'integer',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }
}
