<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Internship extends Model
{
    protected $table = 'internships';

    public $timestamps = false;

    protected $fillable = [
        'title',
        'objective',
        'description',
        'duration',
        'responsibilities',
        'opportunities',
        'supervisor',
        'eligibility',
        'benefits',
        'img_url',
    ];
}
