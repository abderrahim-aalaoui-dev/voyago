<?php

namespace Database\Seeders;

use App\Models\Hotel;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $hotels = [
            ['Riad Majorelle', 'Marrakech', 5, 1450, 9.2],
            ['Atlas Palace', 'Marrakech', 4, 820, 8.6],
            ['Hôtel Corniche', 'Casablanca', 4, 760, 8.4],
            ['Dar Medina', 'Fès', 4, 690, 8.8],
            ['Tanger Bay', 'Tanger', 4, 740, 8.5],
            ['Kasbah Blue', 'Chefchaouen', 3, 390, 9.0],
        ];

        foreach ($hotels as [$nom, $ville, $etoiles, $prix, $note]) {
            Hotel::create(compact('nom', 'ville', 'etoiles', 'prix', 'note'));
        }
    }
}