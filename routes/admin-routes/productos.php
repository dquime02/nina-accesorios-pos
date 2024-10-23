<?php

use App\Http\Controllers\Admin\ProductosController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('productos', [ProductosController::class, 'index'])
        ->name('productos');
});
