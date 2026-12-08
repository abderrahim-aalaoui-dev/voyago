<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Train extends Model
{
    protected $fillable = [
        'depart', 'arrivee', 'jour', 'heure_depart',
        'heure_arrivee', 'prix', 'places',
    ];
}