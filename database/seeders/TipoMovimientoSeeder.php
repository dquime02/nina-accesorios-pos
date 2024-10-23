<?php

namespace Database\Seeders;

use App\Models\Cuentas\TipoMovimiento;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TipoMovimientoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        TipoMovimiento::create([
            'nombre' => 'Ingreso'
        ]);

        TipoMovimiento::create([
            'nombre' => 'Egreso'
        ]);
    }
}
