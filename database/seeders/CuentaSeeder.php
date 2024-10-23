<?php

namespace Database\Seeders;

use App\Models\Cuentas\Cuenta;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CuentaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Cuenta::create([
            'nombre' => 'Principal',
            'saldo' => 0.0
        ]);
    }
}
