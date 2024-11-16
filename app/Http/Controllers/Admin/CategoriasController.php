<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Productos\CategoriaProducto;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoriasController extends Controller
{
    public function index(): Response
    {
        $categorias_productos = CategoriaProducto::all();

        foreach($categorias_productos as $categoria) {
            $categoria->loadPadres();
        }

        return Inertia::render('Categorias/CategoriasIndex', [
            'categorias_productos' => $categorias_productos
        ]);
    }

    public function create()
    {
        $categorias_productos = CategoriaProducto::all();

        foreach($categorias_productos as $categoria) {
            $categoria->loadPadres();
        }

        return Inertia::render('Categorias/CategoriasCreate');
    }

    public function store($request)
    {

    }

    public function edit(CategoriaProducto $categoria)
    {
        return Inertia::render('Categorias/CategoriasCreate', [
            'categoria' => $categoria
        ]);
    }
}
