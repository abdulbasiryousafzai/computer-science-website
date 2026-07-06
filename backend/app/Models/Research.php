<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Research extends Model
{
    protected $table = 'research';
    public $timestamps = false;
    protected $fillable = [
        'title',
        'description',
        'img_url',
        'author_name',
        'publish_date',
    ];
}
