<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\Productos\ProductosVentaCollection;
use App\Models\Productos\Producto;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class POSController extends Controller
{
    public function index(): Response
    {
        $productos = Producto::all();

        return Inertia::render('POS/POSIndex', [
            'productos' => new ProductosVentaCollection($productos)
        ]);
    }
}
