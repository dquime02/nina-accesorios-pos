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
        $ingreso = TipoMovimiento::create([
            'nombre' => 'Ingreso'
        ]);
        $ingreso->categoriasMovimientos()->create([
            'nombre' => 'Ingreso de dinero'
        ]);

        $egreso = TipoMovimiento::create([
            'nombre' => 'Egreso'
        ]);
        $egreso->categoriasMovimientos()->create([
            'nombre' => 'Retiro de dinero'
        ]);
    }
}
