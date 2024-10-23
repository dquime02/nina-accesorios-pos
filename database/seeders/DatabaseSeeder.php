<?php

namespace Database\Seeders;

use App\Models\Clientes\Cliente;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        User::factory()->create([
            'nombre' => 'David Ivan',
            'apellido_paterno' => 'Quime',
            'apellido_materno' => 'Montalvo',
            'correo_electronico' => 'johndoe@example.com',
            'password' => 'secret',
        ]);

        // User::factory(5)->create();

        // Cliente::factory(50)->create();
    }
}
