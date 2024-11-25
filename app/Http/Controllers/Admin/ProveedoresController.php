<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Proveedores\ProveedorStoreRequest;
use App\Http\Requests\Proveedores\ProveedorUpdateRequest;
use App\Http\Resources\Proveedores\ProveedoresIndexCollection;
use App\Http\Resources\Proveedores\ProveedorResource;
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
                'usuario_modificacion_id' => $userId,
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
            'proveedor' => new ProveedorResource($proveedor)
        ]);
    }

    public function update(Proveedor $proveedor, ProveedorUpdateRequest $request)
    {
        try {
            // dd($request->validated());

            DB::beginTransaction();
            $validated = $request->validated();
            $userId = $request->user()->id;

            $proveedor->update([
                'nombre' => $validated['nombre'],
                'usuario_modificacion_id' => $userId,
            ]);

            // ELIMINAR TELÉFONOS
            $telefonosActuales = $proveedor->telefonos->pluck('id')->toArray();
            $idsTelefonosRequest = collect($validated['telefonos'])->pluck('id')->toArray();
            $idsAEliminar = array_diff($telefonosActuales, $idsTelefonosRequest);
            Telefono::whereIn('id', $idsAEliminar)->delete();
            TelefonoProveedor::whereIn('telefono_id', $idsAEliminar)->delete();

            // CREAR, MODIFICAR TELÉFONOS
            foreach ($validated['telefonos'] as $telefono) {
                if ($telefono['id'] == 0) {
                    $nuevoTelefono = Telefono::create([
                        'numero' => $telefono['numero']
                    ]);

                    $telefonoProveedor = TelefonoProveedor::create([
                        'proveedor_id' => $proveedor->id,
                        'telefono_id' => $nuevoTelefono->id,
                    ]);
                }

                if ($telefono['id'] != 0) {
                    $telefonoModificacion = Telefono::find($telefono['id']);
                    $telefonoModificacion->update([
                        'numero' => $telefono['numero']
                    ]);
                }
            }

            // ELIMINAR CORREOS
            $correosActuales = $proveedor->correosElectronicos->pluck('id')->toArray();
            $idsCorreosRequest = collect($validated['correos_electronicos'])->pluck('id')->toArray();
            $idsAEliminar = array_diff($correosActuales, $idsCorreosRequest);
            CorreoElectronico::whereIn('id', $idsAEliminar)->delete();
            CorreoElectronicoProveedor::whereIn('correo_electronico_id', $idsAEliminar)->delete();

            // CREAR, MODIFICAR CORREOS
            foreach ($validated['correos_electronicos'] as $correo) {
                if ($correo['id'] == 0) {
                    $nuevoCorreo = CorreoElectronico::create([
                        'correo_electronico' => $correo['correo_electronico']
                    ]);

                    $correoProveedor = CorreoElectronicoProveedor::create([
                        'proveedor_id' => $proveedor->id,
                        'correo_electronico_id' => $nuevoCorreo->id,
                    ]);
                }

                if ($correo['id'] != 0) {
                    $correoModificacion = CorreoElectronico::find($correo['id']);
                    $correoModificacion->update([
                        'correo_electronico' => $correo['correo_electronico']
                    ]);
                }
            }

            // ELIMINAR DIRECCIONES
            $direccionesActuales = $proveedor->direcciones->pluck('id')->toArray();
            $idsDireccionesRequest = collect($validated['direcciones'])->pluck('id')->toArray();
            $idsAEliminar = array_diff($direccionesActuales, $idsDireccionesRequest);
            Direccion::whereIn('id', $idsAEliminar)->delete();
            DireccionProveedor::whereIn('direccion_id', $idsAEliminar)->delete();

            // CREAR, MODIFICAR DIRECCIONES
            foreach ($validated['direcciones'] as $direccion) {
                if ($direccion['id'] == 0) {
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

                if ($direccion['id'] != 0) {
                    $direccionModificacion = Direccion::find($direccion['id']);
                    $direccionModificacion->update([
                        'calle' => $direccion['calle'],
                        'colonia' => $direccion['colonia'],
                        'codigo_postal' => $direccion['codigo_postal'],
                        'ciudad' => $direccion['ciudad'],
                        'estado' => $direccion['estado'],
                        'ubicacion' => $direccion['ubicacion'],
                    ]);
                }
            }

            // ELIMINAR PAGINAS
            $paginasActuales = $proveedor->paginasWeb->pluck('id')->toArray();
            $idsPaginasRequest = collect($validated['paginas_web'])->pluck('id')->toArray();
            $idsAEliminar = array_diff($paginasActuales, $idsPaginasRequest);
            PaginaWebProveedor::whereIn('id', $idsAEliminar)->delete();

            // CREAR, MODIFICAR PAGINAS
            foreach ($validated['paginas_web'] as $pagina) {
                if ($pagina['id'] == 0) {
                    $nuevaPagina = PaginaWebProveedor::create([
                        'url' => $pagina['url'],
                        'descripcion' => $pagina['descripcion'],
                        'proveedor_id' => $proveedor->id,
                    ]);
                }

                if ($pagina['id'] != 0) {
                    $paginaModificacion = PaginaWebProveedor::find($pagina['id']);
                    $paginaModificacion->update([
                        'url' => $pagina['url'],
                        'descripcion' => $pagina['descripcion'],
                    ]);
                }
            }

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
        try {
            $proveedor->delete();

            return Redirect::route('proveedores')->with('success', 'Proveedor eliminado correctamente.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error($e->getMessage());

            return Redirect::back()->with('error', 'Ha ocurrido un error: '.$e->getMessage());
        }
    }

    public function restore(Proveedor $proveedor)
    {
        $proveedor->restore();

        return Redirect::back()->with('success', 'Proveedor restaurado correctamente.');
    }
}
