<?php

namespace App\Http\Controllers\Admin\Productos;

use App\Http\Controllers\Controller;
use App\Models\Productos\CategoriaProducto;
use App\Models\Productos\EstatusProducto;
use App\Models\Productos\Producto;
use App\Models\Proveedores\Proveedor;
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
                'costo' => 100,
                'precio' => 200,
                'stock' => 1,
                'descripcion' => 'Descripcion de prueba',
                'estatus_producto' => [
                    'id' => '1',
                    'nombre' => 'Disponible'
                ]
            ],
            [
                'id' => 2,
                'nombre' => 'Otro collar',
                'costo' => 120,
                'precio' => 230,
                'stock' => 1,
                'descripcion' => 'Descripcion de prueba 2',
                'estatus_producto' => [
                    'id' => '1',
                    'nombre' => 'Disponible'
                ]
            ],
            [
                'id' => 3,
                'nombre' => 'Anillo',
                'costo' => 50,
                'precio' => 100,
                'stock' => 1,
                'descripcion' => 'Descripcion de prueba 3',
                'estatus_producto' => [
                    'id' => '2',
                    'nombre' => 'No disponible'
                ]
            ],
        ];

        $estatus = EstatusProducto::all();

        return Inertia::render('Productos/ProductosIndex', [
            'productos' => [],
            'estatus_productos' => $estatus
        ]);
    }

    public function create() : Response
    {
        $estatus = EstatusProducto::all();
        $categorias = CategoriaProducto::all();
        $proveedores = Proveedor::all();

        return Inertia::render('Productos/ProductosCreate', [
            'estatus_productos' => $estatus,
            'categorias_productos' => $categorias,
            'proveedores' => $proveedores,
        ]);
    }

    public function store(Request $request)
    {

    }

    public function edit($producto)
    {
        return Inertia::render('Dashboard/Index');
    }

    public function update()
    {

    }

    public function destroy()
    {

    }

    public function restore()
    {

    }
}
