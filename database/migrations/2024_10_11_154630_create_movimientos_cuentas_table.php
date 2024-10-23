<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('movimientos_cuentas', function (Blueprint $table) {
            $table->id();
            $table->string('concepto');
            $table->float('monto');
            $table->string('referencia', 25);

            // FOREIGN KEYs
            $table->unsignedBigInteger('cuenta_id');
            $table->foreign('cuenta_id')->references('id')->on('cuentas');

            $table->unsignedBigInteger('categoria_movimiento_id');
            $table->foreign('categoria_movimiento_id')->references('id')->on('categorias_movimientos');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('movimientos_cuentas');
    }
};
