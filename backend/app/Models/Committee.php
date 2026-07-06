<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Committee extends Model
{
    public $table = "committee";
    public $timestamps = false;
    protected $guarded = [];
    
    public function committee_member(){
        return $this->hasMany(Committee_Member::class,"committee_id");
    }
}
