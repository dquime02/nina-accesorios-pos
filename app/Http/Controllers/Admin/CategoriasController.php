<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Productos\CategoriaStoreRequest;
use App\Http\Requests\Productos\CategoriaUpdateRequest;
use App\Http\Resources\Productos\CategoriaIndexCollection;
use App\Http\Resources\Productos\CategoriaProductoResource;
use App\Http\Resources\Productos\CategoriasListaCollection;
use App\Models\Productos\CategoriaProducto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class CategoriasController extends Controller
{
    public function index(): Response
    {
        $categorias_productos = CategoriaProducto::all();

        return Inertia::render('Categorias/CategoriasIndex', [
            'categorias_productos' => new CategoriaIndexCollection($categorias_productos)
        ]);
    }

    public function create()
    {
        $categorias_productos = CategoriaProducto::all();

        return Inertia::render('Categorias/CategoriasCreate', [
            'categorias_productos' => new CategoriasListaCollection($categorias_productos)
        ]);
    }

    public function store(CategoriaStoreRequest $request)
    {
        $categoria = CategoriaProducto::create(
            $request->validated()
        );

        return Redirect::route('categorias')->with('success', 'Categoría creada exitosamente.');
    }

    public function edit(CategoriaProducto $categoria)
    {
        $categorias_productos = CategoriaProducto::where('id', '!=', $categoria->id)->get();

        return Inertia::render('Categorias/CategoriasEdit', [
            'categoria' => new CategoriaProductoResource($categoria),
            'categorias_productos' => new CategoriasListaCollection($categorias_productos)
        ]);
    }

    public function update(CategoriaProducto $categoria, CategoriaUpdateRequest $request)
    {
        $categoria->update(
            $request->validated()
        );

        return Redirect::back()->with('success', 'Categoria actualizada correctamente.');
    }

    public function destroy(CategoriaProducto $categoria)
    {
        $categoria->delete();

        return Redirect::route('categorias')->with('success', 'Categoría eliminada correctamente.');
    }

    public function restore(CategoriaProducto $categoria)
    {
        $categoria->restore();

        return Redirect::back()->with('success', 'Categoría restaurado correctamente.');
    }
}
