<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    protected $fillable = [
        'title',
        'description',
        'date',
        'start_time',
        'end_time',
        'user_id',
    ]; 

    public function user() 
    {
        return $this->belongsTo(User::class);
    }
}
