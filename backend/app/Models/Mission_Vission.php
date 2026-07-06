<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mission_Vission extends Model
{
    protected $table = 'mission_vision';

    public $timestamps = false;

    protected $fillable = [
        'title',
        'description',
    ];
}
