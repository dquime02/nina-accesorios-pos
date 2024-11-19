<?php

use App\Http\Controllers\Admin\ProveedoresController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('proveedores', [ProveedoresController::class, 'index'])
        ->name('proveedores');

    Route::get('proveedores/crear', [ProveedoresController::class, 'create'])
        ->name('proveedores.create');

    Route::post('proveedores/crear', [ProveedoresController::class, 'store'])
        ->name('proveedores.store');

    Route::get('proveedores/{proveedor}/editar', [ProveedoresController::class, 'edit'])
        ->name('proveedores.edit');

    Route::put('proveedores/{proveedor}', [ProveedoresController::class, 'update'])
        ->name('proveedores.update');

    Route::delete('proveedores/{proveedor}', [ProveedoresController::class, 'destroy'])
        ->name('proveedores.destroy');

    Route::get('proveedores/{proveedor}/restore', [ProveedoresController::class, 'restore'])
        ->name('proveedores.restore');
});
