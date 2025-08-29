<?php
namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;


class User extends Authenticatable
{
    use HasFactory;
    protected $fillable = ['name', 'email'];


    public function roles(): BelongsToMany
    {
        return $this->belongsToMany(Role::class);
    }
}