<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudentProject extends Model
{
    protected $table = 'student_projects';
    public $timestamps = false;
    protected $fillable = [
        'title',
        'student_name',
        'description',
        'image_url',
        'classes_id',
        'department_id',
    ];
    function department()
    {
        return $this->belongsTo(Department::class, 'department_id');
    }
    function classes()
    {
        return $this->belongsTo(Classes::class, 'classes_id');
    }
}
