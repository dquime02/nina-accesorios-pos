<?php

use App\Http\Controllers\Admin\Productos\ProductosApartadosController;
use App\Http\Controllers\Admin\Productos\ProductosController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    // PRODUCTOS
    Route::get('productos', [ProductosController::class, 'index'])
        ->name('productos');

    Route::get('productos/create', [ProductosController::class, 'create'])
        ->name('productos.create');

    Route::post('productos', [ProductosController::class, 'store'])
        ->name('productos.store');

    Route::get('productos/{producto}/edit', [ProductosController::class, 'edit'])
        ->name('productos.edit');

    Route::put('productos/{producto}', [ProductosController::class, 'update'])
        ->name('productos.update');

    Route::delete('productos/{producto}', [ProductosController::class, 'destroy'])
        ->name('productos.destroy');

    Route::put('productos/{producto}/restore', [ProductosController::class, 'restore'])
        ->name('productos.restore');

    // PRODUCTOS APARTADOS
    Route::get('productos/apartados', [ProductosApartadosController::class, 'index'])
        ->name('productos.apartados');
});
