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
        Schema::create('productos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 50);
            $table->float('costo');
            $table->float('precio')->nullable();
            $table->string('descripcion')->nullable();
            $table->integer('stock')->default(0);
            $table->string('codigo_barras', 20)->nullable();
            $table->string('sku', 20)->nullable();

            // FOREIGN KEYs
            $table->unsignedBigInteger('estatus_producto_id');
            $table->foreign('estatus_producto_id')->references('id')->on('estatus_productos');

            $table->unsignedBigInteger('categoria_producto_id');
            $table->foreign('categoria_producto_id')->references('id')->on('categorias_productos');

            $table->unsignedBigInteger('proveedor_id')->nullable();
            $table->foreign('proveedor_id')->references('id')->on('proveedores');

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
        Schema::dropIfExists('productos');
    }
};
