<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $hotels = [
            [1, 'Riad Majorelle', 'Marrakech', 5, 1450, 9.2],
            [2, 'Atlas Palace', 'Marrakech', 4, 820, 8.6],
            [3, 'Hôtel Corniche', 'Casablanca', 4, 760, 8.4],
            [4, 'Dar Medina', 'Fès', 4, 690, 8.8],
            [5, 'Tanger Bay', 'Tanger', 4, 740, 8.5],
            [6, 'Kasbah Blue', 'Chefchaouen', 3, 390, 9.0],
        ];

        foreach ($hotels as [$id, $nom, $ville, $etoiles, $prix, $note]) {
            DB::table('hotels')->updateOrInsert(
                ['id' => $id],
                [
                    'nom' => $nom,
                    'ville' => $ville,
                    'etoiles' => $etoiles,
                    'prix' => $prix,
                    'note' => $note,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }

        if (DB::getDriverName() === 'pgsql') {
            DB::statement("SELECT setval(pg_get_serial_sequence('hotels','id'), (SELECT MAX(id) FROM hotels))");
        }

        $this->call([
            RoomSeeder::class,
            TrainSeeder::class,
            AdminSeeder::class,
        ]);
    }
}