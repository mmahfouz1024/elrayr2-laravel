<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasUuids;

    protected $table = 'projects';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'name',
        'code',
        'client_name',
        'client_contact',
        'location',
        'start_date',
        'end_date',
        'contract_value',
        'payment_type',
        'status',
        'project_manager_id',
        'site_engineer_id',
        'description',
        'latitude',
        'longitude',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'contract_value' => 'decimal:2',
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
    ];

    public function manager()
    {
        return $this->belongsTo(User::class, 'project_manager_id');
    }

    public function siteEngineer()
    {
        return $this->belongsTo(User::class, 'site_engineer_id');
    }

    public function phases()
    {
        return $this->hasMany(ProjectPhase::class, 'project_id')->orderBy('order_index');
    }

    public function documents()
    {
        return $this->hasMany(ProjectDocument::class, 'project_id')->orderBy('uploaded_at', 'desc');
    }

    public function progressReports()
    {
        return $this->hasMany(ProjectProgress::class, 'project_id')->orderBy('report_date', 'desc');
    }

    public function materialRequests()
    {
        return $this->hasMany(MaterialRequest::class, 'project_id');
    }

    public function submittals()
    {
        return $this->hasMany(MaterialSubmittal::class, 'project_id');
    }

    public function subcontractorContracts()
    {
        return $this->hasMany(SubcontractorContract::class, 'project_id');
    }

    public function clientIpcs()
    {
        return $this->hasMany(ClientIpc::class, 'project_id');
    }

    public function expenses()
    {
        return $this->hasMany(Expense::class, 'project_id');
    }

    public function attendanceLogs()
    {
        return $this->hasMany(LaborAttendance::class, 'project_id');
    }
}
