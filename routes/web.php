<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Auth\LoginController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Auth

Route::get('login', [LoginController::class, 'create'])
    ->name('login')
    ->middleware('guest');

Route::post('login', [LoginController::class, 'store'])
    ->name('login.store')
    ->middleware('guest');

Route::delete('logout', [LoginController::class, 'destroy'])
    ->name('logout');

Route::middleware('auth')->group(function () {

    // Dashboard

    Route::get('/', [DashboardController::class, 'index'])
        ->name('dashboard');
});

require __DIR__.'/admin-routes/categorias.php';
require __DIR__.'/admin-routes/clientes.php';
require __DIR__.'/admin-routes/finanzas.php';
require __DIR__.'/admin-routes/pos.php';
require __DIR__.'/admin-routes/productos.php';
require __DIR__.'/admin-routes/proveedores.php';
require __DIR__.'/admin-routes/users.php';
require __DIR__.'/admin-routes/ventas.php';
