<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subject extends Model
{
    protected $table = 'subjects';
public $timestamps = false;
    protected $fillable = [
        'semester_id',
        'subject_name',
        'short_description',
        'image_url',
'classes_id'
    ];
    public function semester()
    {
        return $this->belongsTo(Semester::class);
    }
public function classes()
    {
        return $this->belongsTo(Classes::class);
    }
public function result()
    {
        return $this->hasMany(Result::class);
    }
}
