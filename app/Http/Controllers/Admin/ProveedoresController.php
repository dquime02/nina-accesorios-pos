<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Proveedores\ProveedorStoreRequest;
use App\Http\Requests\Proveedores\ProveedorUpdateRequest;
use App\Http\Resources\Proveedores\ProveedoresIndexCollection;
use App\Models\Contactos\CorreoElectronico;
use App\Models\Contactos\Direccion;
use App\Models\Contactos\Telefono;
use App\Models\Proveedores\CorreoElectronicoProveedor;
use App\Models\Proveedores\DireccionProveedor;
use App\Models\Proveedores\PaginaWebProveedor;
use App\Models\Proveedores\Proveedor;
use App\Models\Proveedores\TelefonoProveedor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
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
        try {
            DB::beginTransaction();
            $validated = $request->validated();
            $userId = $request->user()->id;

            $proveedor = Proveedor::create([
                'nombre' => $validated['nombre'],
                'usuario_creacion_id' => $userId,
                'usuario_modificacion_id' => $userId
            ]);

            foreach ($validated['telefonos'] as $telefono) {
                $nuevoTelefono = Telefono::create([
                    'numero' => $telefono['numero']
                ]);

                $telefonoProveedor = TelefonoProveedor::create([
                    'proveedor_id' => $proveedor->id,
                    'telefono_id' => $nuevoTelefono->id,
                ]);
            }

            foreach ($validated['correos_electronicos'] as $correo) {
                $nuevoCorreo = CorreoElectronico::create([
                    'correo_electronico' => $correo['correo_electronico']
                ]);

                $correoProveedor = CorreoElectronicoProveedor::create([
                    'proveedor_id' => $proveedor->id,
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

                $direccionProveedor = DireccionProveedor::create([
                    'proveedor_id' => $proveedor->id,
                    'direccion_id' => $nuevaDireccion->id,
                ]);
            }

            foreach ($validated['paginas_web'] as $pagina) {
                $nuevaPagina = PaginaWebProveedor::create([
                    'url' => $pagina['url'],
                    'descripcion' => $pagina['descripcion'],
                    'proveedor_id' => $proveedor->id,
                ]);
            }

            DB::commit();

            return Redirect::route('proveedores')->with('success', 'Categoría creada exitosamente.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error($e->getMessage());

            return Redirect::back()->with('error', 'Ha ocurrido un error: '.$e->getMessage());
        }
    }

    public function edit(Proveedor $proveedor)
    {
        $proveedor->load('telefonos', 'correosElectronicos', 'direcciones', 'paginasWeb');

        return Inertia::render('Proveedores/ProveedoresEdit', [
            'proveedor' => $proveedor
        ]);
    }

    public function update(Proveedor $proveedor, ProveedorUpdateRequest $request)
    {
        try {
            dd($request->validated());

            DB::beginTransaction();
            $validated = $request->validated();
            $userId = $request->user()->id;

            DB::commit();

            return Redirect::route('proveedores')->with('success', 'El proveedor se ha editado correctamente.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error($e->getMessage());

            return Redirect::back()->with('error', 'Ha ocurrido un error: '.$e->getMessage());
        }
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
