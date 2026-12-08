<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $fillable = [
    'user_id', 'hotel_id', 'room_id', 'date_arrivee', 'date_depart',
    'personnes', 'prix_total', 'statut', 'telephone',
];

    public function hotel()
    {
        return $this->belongsTo(Hotel::class);
    }

    public function room()
    {
        return $this->belongsTo(Room::class);
    }
}