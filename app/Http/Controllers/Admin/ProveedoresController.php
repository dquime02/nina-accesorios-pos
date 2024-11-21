<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Proveedores\ProveedorStoreRequest;
use App\Http\Resources\Proveedores\ProveedoresIndexCollection;
use App\Models\Proveedores\Proveedor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class ProveedoresController extends Controller
{
    public function index(): Response
    {
        $proveedores = Proveedor::all();

        return Inertia::render('Proveedores/ProveedoresIndex', [
            'proveedores' => new ProveedoresIndexCollection($proveedores)
        ]);
    }

    public function create()
    {
        return Inertia::render('Proveedores/ProveedoresCreate');
    }

    public function store(ProveedorStoreRequest $request)
    {
        dd($request->validated());
        // $proveedor = Proveedor::create(
        //     $request->validated()
        // );

        return Redirect::route('categorias')->with('success', 'Categoría creada exitosamente.');
    }

    public function edit(Proveedor $proveedor)
    {

    }

    public function update(Proveedor $proveedor, Request $request)
    {

    }

    public function destroy(Proveedor $proveedor)
    {
        $proveedor->delete();

        return Redirect::route('categorias')->with('success', 'Proveedor eliminado correctamente.');
    }

    public function restore(Proveedor $proveedor)
    {
        $proveedor->restore();

        return Redirect::back()->with('success', 'Proveedor restaurado correctamente.');
    }
}
