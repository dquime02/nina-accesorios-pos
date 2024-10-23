<?php

use App\Http\Controllers\Admin\VentasController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('ventas', [VentasController::class, 'index'])
        ->name('ventas');
});
