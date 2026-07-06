<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Final_Year_Project extends Model
{
    protected $table = 'final_year_projects';

    public $timestamps = false;

    protected $fillable = [
        'title',
        'students_names',
        'description',
        'image_url',
        'project_year',
        'department_id',
    ];

    public function department()
    {
        return $this->belongsTo(Department::class);
    }
}
