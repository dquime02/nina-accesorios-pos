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
        Schema::create('productos_apartados', function (Blueprint $table) {
            $table->id();

            // FOREIGN KEYs
            $table->unsignedBigInteger('producto_id');
            $table->foreign('producto_id')->references('id')->on('productos');

            $table->unsignedBigInteger('cliente_id');
            $table->foreign('cliente_id')->references('id')->on('clientes');

            $table->unsignedBigInteger('estatus_id');
            $table->foreign('estatus_id')->references('id')->on('estatus_productos_apartados');

            // Users
            $table->unsignedBigInteger('usuario_creacion_id');
            $table->foreign('usuario_creacion_id')->references('id')->on('users');

            $table->unsignedBigInteger('usuario_modificacion_id');
            $table->foreign('usuario_modificacion_id')->references('id')->on('users');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('productos_apartados');
    }
};
