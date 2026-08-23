<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class ProjectProgress extends Model
{
    use HasUuids;

    protected $table = 'project_progress';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'project_id',
        'phase_id',
        'report_date',
        'planned_percentage',
        'actual_percentage',
        'notes',
        'reported_by',
    ];

    protected $casts = [
        'report_date' => 'date',
        'planned_percentage' => 'decimal:2',
        'actual_percentage' => 'decimal:2',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function phase()
    {
        return $this->belongsTo(ProjectPhase::class, 'phase_id');
    }

    public function reporter()
    {
        return $this->belongsTo(User::class, 'reported_by');
    }
}
