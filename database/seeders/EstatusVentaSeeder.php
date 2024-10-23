<?php

namespace Database\Seeders;

use App\Models\Ventas\EstatusVenta;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EstatusVentaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        EstatusVenta::create([
            'nombre' => 'Pagado'
        ]);

        EstatusVenta::create([
            'nombre' => 'Sin pagar'
        ]);

        EstatusVenta::create([
            'nombre' => 'Abonado'
        ]);

        EstatusVenta::create([
            'nombre' => 'Cancelado'
        ]);
    }
}
