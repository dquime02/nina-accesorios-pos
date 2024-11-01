<?php

namespace App\Http\Controllers\Admin\Productos;

use App\Http\Controllers\Controller;
use App\Models\Productos\EstatusProducto;
use App\Models\Productos\Producto;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductosController extends Controller
{
    public function index()
    {
        $productos = [
            [
                'id' => 1,
                'nombre' => 'Collar',
                'costo' => 50,
                'precio' => 100,
                'stock' => 1,
                'descripcion' => 'Descripcion de prueba'
            ],
            [
                'id' => 2,
                'nombre' => 'Otro collar',
                'costo' => 50,
                'precio' => 100,
                'stock' => 1,
                'descripcion' => 'Descripcion de prueba 2'
            ],
        ];

        $estatus = EstatusProducto::all();

        return Inertia::render('Productos/ProductosIndex', [
            'productos' => $productos,
            'estatus_productos' => $estatus
        ]);
    }

    public function edit($producto)
    {
        return Inertia::render('Dashboard/Index');
    }
}
