<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Seminar extends Model
{
    protected $table = 'seminars';
     public $timestamps = false;
    protected $fillable = [
        'title',
        'description',
        'speaker',
        'date',
        'time',
        'location',
        'image',
    ];
}
