<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = [
        'user_id', 'train_id', 'passagers', 'prix_total',
        'statut', 'telephone', 'noms_passagers',
    ];

    protected $casts = [
        'noms_passagers' => 'array',
    ];

    public function train()
    {
        return $this->belongsTo(Train::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}