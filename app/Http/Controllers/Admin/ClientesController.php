<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ClientesStoreRequest;
use App\Http\Requests\ClientesUpdateRequest;
use App\Http\Resources\ClienteCollection;
use App\Http\Resources\ClienteResource;
use App\Models\Clientes\Cliente;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Request;
use Inertia\Inertia;
use Inertia\Response;

class ClientesController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Clientes/ClientesIndex', [
            'clientes' => new ClienteCollection(
                Cliente::orderBy('nombre')
                    ->paginate()
                    ->appends(Request::all())
            ),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create() : Response
    {
        return Inertia::render('Clientes/ClientesCreate');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ClientesStoreRequest $request) : RedirectResponse
    {
        $cliente = Cliente::create(
            $request->validated()
        );

        return Redirect::route('clientes')->with('success', 'El cliente se ha creado exitosamente.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Cliente $cliente) : Response
    {
        return Inertia::render('Clientes/ClientesEdit', [
            'cliente' => new ClienteResource($cliente),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Cliente $cliente, ClientesUpdateRequest $request) : RedirectResponse
    {
        $cliente->update(
            $request->validated()
        );

        return Redirect::back()->with('success', 'El cliente se ha actualizado correctamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Cliente $cliente) : RedirectResponse
    {
        $cliente->delete();

        return Redirect::back()->with('success', 'El cliente se ha eliminado correctamente.');
    }

    public function restore(Cliente $cliente): RedirectResponse
    {
        $cliente->restore();

        return Redirect::back()->with('success', 'Cliente restaurado.');
    }
}
