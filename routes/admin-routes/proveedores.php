<?php

use App\Http\Controllers\Admin\ProveedoresController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('proveedores', [ProveedoresController::class, 'index'])
        ->name('proveedores');
});
