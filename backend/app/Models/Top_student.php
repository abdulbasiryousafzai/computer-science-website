<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Top_student extends Model
{
    protected $table = 'top_students';
    public $timestamps = false;
    protected $fillable = [
        'name',
        'classes_id',
        'department_id',
        'image',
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
