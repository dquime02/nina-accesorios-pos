<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\ClientesController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ImagesController;
use App\Http\Controllers\OrganizationsController;
use App\Http\Controllers\UsersController;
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

    // Users

    Route::get('users', [UsersController::class, 'index'])
        ->name('users');

    Route::get('users/create', [UsersController::class, 'create'])
        ->name('users.create');

    Route::post('users', [UsersController::class, 'store'])
        ->name('users.store');

    Route::get('users/{user}/edit', [UsersController::class, 'edit'])
        ->name('users.edit');

    Route::put('users/{user}', [UsersController::class, 'update'])
        ->name('users.update');

    Route::delete('users/{user}', [UsersController::class, 'destroy'])
        ->name('users.destroy');

    Route::put('users/{user}/restore', [UsersController::class, 'restore'])
        ->name('users.restore');

    // Clientes

    Route::get('clientes', [ClientesController::class, 'index'])
        ->name('clientes');

    Route::get('clientes/create', [ClientesController::class, 'create'])
        ->name('clientes.create');

    Route::post('clientes', [ClientesController::class, 'store'])
        ->name('clientes.store');

    Route::get('clientes/{organization}/edit', [ClientesController::class, 'edit'])
        ->name('clientes.edit');

    Route::put('clientes/{organization}', [ClientesController::class, 'update'])
        ->name('clientes.update');

    Route::delete('clientes/{organization}', [ClientesController::class, 'destroy'])
        ->name('clientes.destroy');

    Route::put('clientes/{organization}/restore', [ClientesController::class, 'restore'])
        ->name('clientes.restore');

    // Organizations

    Route::get('organizations', [OrganizationsController::class, 'index'])
        ->name('organizations');

    Route::get('organizations/create', [OrganizationsController::class, 'create'])
        ->name('organizations.create');

    Route::post('organizations', [OrganizationsController::class, 'store'])
        ->name('organizations.store');

    Route::get('organizations/{organization}/edit', [OrganizationsController::class, 'edit'])
        ->name('organizations.edit');

    Route::put('organizations/{organization}', [OrganizationsController::class, 'update'])
        ->name('organizations.update');

    Route::delete('organizations/{organization}', [OrganizationsController::class, 'destroy'])
        ->name('organizations.destroy');

    Route::put('organizations/{organization}/restore', [OrganizationsController::class, 'restore'])
        ->name('organizations.restore');

    // Images

    Route::get('/img/{path}', [ImagesController::class, 'show'])
        ->where('path', '.*')
        ->name('image');
});

