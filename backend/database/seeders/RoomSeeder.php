<?php

namespace Database\Seeders;

use App\Models\Hotel;
use App\Models\Room;
use Illuminate\Database\Seeder;

class RoomSeeder extends Seeder
{
    public function run(): void
    {
        foreach (Hotel::all() as $hotel) {
            if (Room::where('hotel_id', $hotel->id)->exists()) {
                continue;
            }

            Room::create([
                'hotel_id' => $hotel->id,
                'type' => 'Chambre simple',
                'capacite' => 1,
                'prix_nuit' => (int) round($hotel->prix * 0.8),
            ]);
            Room::create([
                'hotel_id' => $hotel->id,
                'type' => 'Chambre double',
                'capacite' => 2,
                'prix_nuit' => $hotel->prix,
            ]);
            Room::create([
                'hotel_id' => $hotel->id,
                'type' => 'Suite familiale',
                'capacite' => 4,
                'prix_nuit' => (int) round($hotel->prix * 1.6),
            ]);
        }
    }
}