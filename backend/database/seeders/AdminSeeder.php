<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('ADMIN_EMAIL');
        $password = env('ADMIN_PASSWORD');

        if (!$email || !$password) {
            $this->command->error('Définissez ADMIN_EMAIL et ADMIN_PASSWORD dans le fichier .env');
            return;
        }

        $user = User::firstOrNew(['email' => $email]);
        $user->name = $user->name ?: 'Administrateur';
        $user->password = Hash::make($password);
        $user->is_admin = true;
        $user->save();

        $this->command->info("Administrateur prêt : {$email}");
    }
}