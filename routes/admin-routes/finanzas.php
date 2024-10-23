<?php

use App\Http\Controllers\Admin\FinanzasController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    Route::get('finanzas', [FinanzasController::class, 'index'])
        ->name('finanzas');
});
