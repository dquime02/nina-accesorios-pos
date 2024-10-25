<?php

namespace App\Http\Controllers\Admin\Productos;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductosApartadosController extends Controller
{
    public function index()
    {
        return Inertia::render('Productos/ProductosApartados/ProductosApartadosIndex');
    }
}
