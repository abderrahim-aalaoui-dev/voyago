<?php

namespace Database\Seeders;

use App\Models\Train;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class TrainSeeder extends Seeder
{
    public function run(): void
    {
        $lignes = [
            ['Casablanca', 'Rabat', 55, 60],
            ['Rabat', 'Casablanca', 55, 60],
            ['Casablanca', 'Marrakech', 140, 175],
            ['Marrakech', 'Casablanca', 140, 175],
            ['Casablanca', 'Tanger', 215, 195],
            ['Tanger', 'Casablanca', 215, 195],
            ['Rabat', 'Fès', 120, 165],
            ['Fès', 'Rabat', 120, 165],
        ];

        $horaires = ['07:30', '12:00', '17:30'];

        for ($i = 0; $i < 14; $i++) {
            $jour = Carbon::today()->addDays($i);

            foreach ($lignes as [$depart, $arrivee, $prix, $duree]) {
                foreach ($horaires as $heure) {
                    $debut = $jour->copy()->setTimeFromTimeString($heure);

                    Train::create([
                        'depart' => $depart,
                        'arrivee' => $arrivee,
                        'jour' => $jour->toDateString(),
                        'heure_depart' => $heure,
                        'heure_arrivee' => $debut->copy()->addMinutes($duree)->format('H:i'),
                        'prix' => $prix,
                        'places' => 40,
                    ]);
                }
            }
        }
    }
}