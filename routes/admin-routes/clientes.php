<?php

use App\Http\Controllers\Admin\ClientesController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    // Clientes

    Route::get('clientes', [ClientesController::class, 'index'])
        ->name('clientes');

    Route::get('clientes/create', [ClientesController::class, 'create'])
        ->name('clientes.create');

    Route::post('clientes', [ClientesController::class, 'store'])
        ->name('clientes.store');

    Route::get('clientes/{cliente}/edit', [ClientesController::class, 'edit'])
        ->name('clientes.edit');

    Route::put('clientes/{cliente}', [ClientesController::class, 'update'])
        ->name('clientes.update');

    Route::delete('clientes/{cliente}', [ClientesController::class, 'destroy'])
        ->name('clientes.destroy');

    Route::put('clientes/{cliente}/restore', [ClientesController::class, 'restore'])
        ->name('clientes.restore');
});
