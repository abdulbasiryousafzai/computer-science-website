<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Classes extends Model
{
    protected $table = 'classes';

    public $timestamps = false;

    protected $fillable = [
        'name',
    ];
    function studentProjects(){
       return  $this->hasMany(Student_project::class);
    }

   function semesters(){

       return  $this->hasMany(Semester::class);
    }
   function topStudents(){

       return  $this->hasMany(Top_student::class);
   }
    function results(){

       return  $this->hasMany(Result::class);
    }

}
