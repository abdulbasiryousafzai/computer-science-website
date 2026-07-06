<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Committee_Member extends Model
{
    public $table = "committee_member";
    public $guarded = [];
    public $timestamps = false;

    public function teacher()
    {
        return $this->belongsTo(Teacher::class);
    }
    public function committee()
    {
        return $this->belongsTo(Committee::class);
    }
}
