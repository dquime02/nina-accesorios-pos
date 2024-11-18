<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\Productos\CategoriaProductoCollection;
use App\Http\Resources\Productos\CategoriaProductoResource;
use App\Http\Resources\Productos\CategoriasListaCollection;
use App\Models\Productos\CategoriaProducto;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoriasController extends Controller
{
    public function index(): Response
    {
        $categorias_productos = CategoriaProducto::all();

        return Inertia::render('Categorias/CategoriasIndex', [
            'categorias_productos' => new CategoriaProductoCollection($categorias_productos)
        ]);
    }

    public function create()
    {
        $categorias_productos = CategoriaProducto::all();

        return Inertia::render('Categorias/CategoriasCreate', [
            'categorias_productos' => new CategoriasListaCollection($categorias_productos)
        ]);
    }

    public function store(Request $request)
    {
        dd($request);
    }

    public function edit(CategoriaProducto $categoria)
    {
        $categorias_productos = CategoriaProducto::all();

        return Inertia::render('Categorias/CategoriasEdit', [
            'categoria' => new CategoriaProductoResource($categoria),
            'categorias_productos' => new CategoriasListaCollection($categorias_productos)
        ]);
    }
}
