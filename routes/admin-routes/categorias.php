<?php

use App\Http\Controllers\Admin\CategoriasController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('categorias', [CategoriasController::class, 'index'])
        ->name('categorias');

    Route::get('categorias/crear', [CategoriasController::class, 'create'])
        ->name('categorias.create');

    Route::post('categorias/crear', [CategoriasController::class, 'store'])
        ->name('categorias.store');

    Route::get('categorias/{categoria}/editar', [CategoriasController::class, 'edit'])
        ->name('categorias.edit');

    Route::put('categorias/{categoria}', [CategoriasController::class, 'update'])
        ->name('categorias.update');

    Route::get('categorias/{categoria}', [CategoriasController::class, 'destroy'])
        ->name('categorias.update');
});
