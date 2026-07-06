<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Department extends Model
{
    protected $table = 'departments';

    public $timestamps = false;

    protected $fillable = [
        'title',
        'description',
        'image_url',
        'detailedDescription', // fixed spelling
    ];

    /**
     * Relationships
     */
    // public function researches()
    // {
    //     return $this->hasMany(Research::class, 'departments_id');
    // }

    public function finalYearProjects()
    {
        return $this->hasMany(Final_Year_Project::class, 'department_id');
    }
public function result()
    {
        return $this->hasMany(Result::class, 'department_id');
    }

    public function studentProjects()
    {
        return $this->hasMany(StudentProject::class, 'department_id');
    }

    public function topStudents()
    {
        return $this->hasMany(Top_student::class, 'department_id');
    }
    public function teachers()
    {
        return $this->hasMany(Teacher::class, 'department_id');
    }
}
