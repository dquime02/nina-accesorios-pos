<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::factory()->create([
            'nombre' => 'David',
            'apellido_paterno' => 'Quime',
            'apellido_materno' => 'Montalvo',
            'correo_electronico' => 'davidiqm@gmail.com',
            'password' => '12345678',
        ]);

        User::factory()->create([
            'nombre' => 'Karolina',
            'apellido_paterno' => 'Ortiz',
            'apellido_materno' => 'Tovar',
            'correo_electronico' => 'karolorto27@gmail.com',
            'password' => '12345678',
        ]);
    }
}
