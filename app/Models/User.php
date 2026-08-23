<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasUuids, Notifiable;

    protected $table = 'users';
    protected $keyType = 'string';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'full_name',
        'email',
        'password',
        'role',
        'phone',
        'avatar_url',
        'is_active',
        'created_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'password' => 'hashed',
            'created_at' => 'datetime',
        ];
    }

    public function permissions()
    {
        return $this->hasMany(UserPermission::class, 'user_id');
    }

    public function managedProjects()
    {
        return $this->hasMany(Project::class, 'project_manager_id');
    }

    public function siteProjects()
    {
        return $this->hasMany(Project::class, 'site_engineer_id');
    }

    public function isAdmin(): bool
    {
        return $this->role === 'admin' || $this->role === 'manager';
    }

    public function isEngineer(): bool
    {
        return $this->role === 'engineer' || $this->role === 'supervisor';
    }
}
