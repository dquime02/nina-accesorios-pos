<?php

use App\Http\Controllers\Admin\Productos\ProductosApartadosController;
use App\Http\Controllers\Admin\Productos\ProductosController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('productos', [ProductosController::class, 'index'])
        ->name('productos');

        Route::get('productos/{producto}/edit', [ProductosController::class, 'edit'])
        ->name('productos.edit');

    Route::get('productos/apartados', [ProductosApartadosController::class, 'index'])
        ->name('productos.apartados');
});
