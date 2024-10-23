<?php

namespace Database\Seeders;

use App\Models\Productos\EstatusProductoApartado;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EstatusProductoApartadoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        EstatusProductoApartado::create([
            'nombre' => 'Apartado'
        ]);

        EstatusProductoApartado::create([
            'nombre' => 'Apartado cancelado'
        ]);

        EstatusProductoApartado::create([
            'nombre' => 'Vendido'
        ]);

        EstatusProductoApartado::create([
            'nombre' => 'Vendido a otra persona'
        ]);
    }
}
