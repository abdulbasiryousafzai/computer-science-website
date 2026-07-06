<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Result extends Model
{
    protected $table = 'results';
              public $timestamps = false;
    protected $fillable = [
        'result_file',
        'subject_id',
        'classes_id',
        'semester_id',
    ];
function subject()
    {
        return $this->belongsTo(Subject::class, 'subject_id');
    }

    public function classes()
    {
        return $this->belongsTo(Classes::class, 'classes_id');
    }

    public function semester()
    {
        return $this->belongsTo(Semester::class);
    }
}
