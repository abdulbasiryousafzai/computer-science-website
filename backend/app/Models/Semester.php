<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Semester extends Model
{
    protected $table = 'semesters';
public $timestamps = false;
    protected $fillable = [
        'classes_id',
        'semester_name',
    ];
function subjects()
{
    return $this->hasMany(Subject::class, 'semester_id');
}
function classes()
{
return $this->belongsTo(Classes::class, 'classes_id');
}
function results()
{
    return $this->hasMany(Result::class, 'results_id');
}
}
