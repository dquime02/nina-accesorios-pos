<?php

namespace Database\Seeders;

use App\Models\Productos\EstatusProducto;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EstatusProductoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        EstatusProducto::create([
            'nombre' => 'Disponible'
        ]);

        EstatusProducto::create([
            'nombre' => 'No disponible'
        ]);
    }
}
