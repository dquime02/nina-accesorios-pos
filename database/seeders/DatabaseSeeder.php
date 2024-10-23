<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(5)->create();

        // Cliente::factory(50)->create();

        $this->call(EstatusProductoSeeder::class);
        $this->call(EstatusProductoApartadoSeeder::class);
        $this->call(EstatusVentaSeeder::class);
        $this->call(TipoMovimientoSeeder::class);
        $this->call(CuentaSeeder::class);
        $this->call(CategoriaProductoSeeder::class);
        $this->call(UserSeeder::class);
    }
}
