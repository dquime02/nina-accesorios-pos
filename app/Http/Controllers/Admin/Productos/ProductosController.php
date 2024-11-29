<?php

namespace App\Http\Controllers\Admin\Productos;

use App\Http\Controllers\Controller;
use App\Http\Requests\Productos\ProductoStoreRequest;
use App\Http\Requests\Productos\ProductoUpdateRequest;
use App\Http\Resources\EstatusListaCollection;
use App\Http\Resources\Productos\CategoriasListaCollection;
use App\Http\Resources\Productos\ProductoDetailsResource;
use App\Http\Resources\Productos\ProductosIndexCollection;
use App\Http\Resources\Proveedores\ProveedorListaCollection;
use App\Models\Fotos\Foto;
use App\Models\Productos\CategoriaProducto;
use App\Models\Productos\EstatusProducto;
use App\Models\Productos\FotoProducto;
use App\Models\Productos\Producto;
use App\Models\Proveedores\Proveedor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Intervention\Image\Facades\Image;

class ProductosController extends Controller
{
    public function index()
    {
        $productos = Producto::all();
        $productos->load('estatus', 'categoria');

        $estatus = EstatusProducto::all();

        return Inertia::render('Productos/ProductosIndex', [
            'productos' => new ProductosIndexCollection($productos),
            'estatus_productos' => new EstatusListaCollection($estatus)
        ]);
    }

    public function create() : Response
    {
        $estatus = EstatusProducto::all();
        $categorias = CategoriaProducto::all();
        $proveedores = Proveedor::all();

        return Inertia::render('Productos/ProductosCreate', [
            'estatus_productos' => new EstatusListaCollection($estatus),
            'categorias_productos' => new CategoriasListaCollection($categorias),
            'proveedores' => new ProveedorListaCollection($proveedores),
        ]);
    }

    public function store(ProductoStoreRequest $request)
    {
        try {
            DB::beginTransaction();
            $validated = $request->validated();
            $userId = $request->user()->id;

            $producto = Producto::create([
                'nombre' => $validated['nombre'],
                'costo' => $validated['costo'],
                'precio' => $validated['precio'],
                'descripcion' => $validated['descripcion'],
                'stock' => $validated['stock'],
                // 'codigo_barras' => $validated['codigo_barras'],
                'sku' => $validated['sku'],
                'estatus_producto_id' => $validated['estatus_id'],
                'categoria_producto_id' => $validated['categoria_id'],
                'proveedor_id' => $validated['proveedor_id'],
                'usuario_creacion_id' => $userId,
                'usuario_modificacion_id' => $userId,
            ]);

            if ($request->hasFile('foto_file')) {
                $foto_file = $request->file('foto_file');
                $nombreArchivo = uniqid() . '.jpg';
                $ruta = "fotos/{$nombreArchivo}";
                $imagen = Image::make($foto_file)
                                ->resize(800, null, function ($constraint) {
                                    $constraint->aspectRatio(); // Mantener la proporción
                                    $constraint->upsize(); // Evitar que se agrande si es más pequeña
                                })
                                ->encode('jpg', 80); // Cambiar el formato y la calidad (75%)

                Storage::put($ruta, $imagen->stream());

                $foto = Foto::create([
                    'link' => $ruta
                ]);

                $fotoProducto = FotoProducto::create([
                    'producto_id' => $producto->id,
                    'foto_id' => $foto->id,
                    'principal' => true
                ]);
            }

            DB::commit();

            return Redirect::route('productos')->with('success', 'Producto creado exitosamente.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error($e->getMessage());

            return Redirect::back()->with('error', 'Ha ocurrido un error: '.$e->getMessage());
        }
    }

    public function edit(Producto $producto)
    {
        $producto->load('estatus', 'categoria', 'proveedor');

        $estatus = EstatusProducto::all();
        $categorias = CategoriaProducto::all();
        $proveedores = Proveedor::all();

        return Inertia::render('Productos/ProductosEdit', [
            'producto' => new ProductoDetailsResource($producto),
            'estatus_productos' => new EstatusListaCollection($estatus),
            'categorias_productos' => new CategoriasListaCollection($categorias),
            'proveedores' => new ProveedorListaCollection($proveedores),
        ]);
    }

    public function update(Producto $producto, ProductoUpdateRequest $request)
    {
        try {
            DB::beginTransaction();
            $validated = $request->validated();
            $userId = $request->user()->id;

            $producto->update([
                'nombre' => $validated['nombre'],
                'costo' => $validated['costo'],
                'precio' => $validated['precio'],
                'descripcion' => $validated['descripcion'],
                'stock' => $validated['stock'],
                // 'codigo_barras' => $validated['codigo_barras'],
                'sku' => $validated['sku'],
                'estatus_producto_id' => $validated['estatus_id'],
                'categoria_producto_id' => $validated['categoria_id'],
                'proveedor_id' => $validated['proveedor_id'],
                'usuario_modificacion_id' => $userId,
            ]);

            if ($request->hasFile('foto_file')) {
                if ($producto->foto) {
                    Storage::delete($producto->foto);

                    $producto->fotoPrincipal->foto->delete();
                    $producto->fotoPrincipal->delete();
                }

                $foto_file = $request->file('foto_file');
                $nombreArchivo = uniqid() . '.jpg';
                $ruta = "fotos/{$nombreArchivo}";
                $imagen = Image::make($foto_file)
                                ->resize(800, null, function ($constraint) {
                                    $constraint->aspectRatio(); // Mantener la proporción
                                    $constraint->upsize(); // Evitar que se agrande si es más pequeña
                                })
                                ->encode('jpg', 80);

                Storage::put($ruta, $imagen->stream());

                $foto = Foto::create([
                    'link' => $ruta
                ]);

                $fotoProducto = FotoProducto::create([
                    'producto_id' => $producto->id,
                    'foto_id' => $foto->id,
                    'principal' => true
                ]);
            }

            DB::commit();

            return Redirect::route('productos')->with('success', 'Producto actualizado exitosamente.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error($e->getMessage());

            return Redirect::back()->with('error', 'Ha ocurrido un error: '.$e->getMessage());
        }
    }

    public function destroy(Producto $producto)
    {
        try {
            $producto->delete();

            return Redirect::route('productos')->with('success', 'Producto eliminado exitosamente.');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error($e->getMessage());

            return Redirect::back()->with('error', 'Ha ocurrido un error: '.$e->getMessage());
        }
    }

    public function restore()
    {

    }
}
