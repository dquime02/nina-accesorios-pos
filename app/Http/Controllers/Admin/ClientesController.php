<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Clientes\ClientesStoreRequest;
use App\Http\Requests\ClientesUpdateRequest;
use App\Http\Resources\Clientes\ClienteIndexCollection;
use App\Http\Resources\Clientes\ClienteResource;
use App\Models\Clientes\Cliente;
use App\Models\Clientes\CorreoElectronicoCliente;
use App\Models\Clientes\DireccionCliente;
use App\Models\Clientes\TelefonoCliente;
use App\Models\Contactos\CorreoElectronico;
use App\Models\Contactos\Direccion;
use App\Models\Contactos\Telefono;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Request;
use Inertia\Inertia;
use Inertia\Response;

class ClientesController extends Controller
{
    public function index(): Response
    {
        $clientes = Cliente::all();

        return Inertia::render('Clientes/ClientesIndex', [
            'clientes' => new ClienteIndexCollection($clientes),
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
        try {
            DB::beginTransaction();
            $validated = $request->validated();
            $userId = $request->user()->id;

            $cliente = Cliente::create([
                'nombre' => $validated['nombre'],
                'apellido_paterno' => $validated['apellido_paterno'],
                'apellido_materno' => $validated['apellido_materno'],
                'usuario_creacion_id' => $userId,
                'usuario_modificacion_id' => $userId,
            ]);

            foreach ($validated['telefonos'] as $telefono) {
                $nuevoTelefono = Telefono::create([
                    'numero' => $telefono['numero']
                ]);

                $telefonoProveedor = TelefonoCliente::create([
                    'cliente_id' => $cliente->id,
                    'telefono_id' => $nuevoTelefono->id,
                ]);
            }

            foreach ($validated['correos_electronicos'] as $correo) {
                $nuevoCorreo = CorreoElectronico::create([
                    'correo_electronico' => $correo['correo_electronico']
                ]);

                $correoProveedor = CorreoElectronicoCliente::create([
                    'cliente_id' => $cliente->id,
                    'correo_electronico_id' => $nuevoCorreo->id,
                ]);
            }

            foreach ($validated['direcciones'] as $direccion) {
                $nuevaDireccion = Direccion::create([
                    'calle' => $direccion['calle'],
                    'colonia' => $direccion['colonia'],
                    'codigo_postal' => $direccion['codigo_postal'],
                    'ciudad' => $direccion['ciudad'],
                    'estado' => $direccion['estado'],
                    'ubicacion' => $direccion['ubicacion'],
                ]);

                $direccionProveedor = DireccionCliente::create([
                    'cliente_id' => $cliente->id,
                    'direccion_id' => $nuevaDireccion->id,
                ]);
            }

            DB::commit();

            return Redirect::route('clientes')->with('success', 'El cliente se ha creado exitosamente.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error($e->getMessage());

            return Redirect::back()->with('error', 'Ha ocurrido un error: '.$e->getMessage());
        }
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
