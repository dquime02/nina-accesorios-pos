<?php

namespace App\Http\Resources\Productos;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ProductosIndexCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request)
    {
        return $this->collection->map(fn ($producto) => [
            'id' => $producto->id,
            'nombre' => $producto->nombre,
            'costo' => $producto->costo,
            'precio' => $producto->precio,
            'stock' => $producto->stock,
            'descripcion' => $producto->descripcion,
            'sku' => $producto->sku,
            'foto' => $producto->foto,
            'estatus' => [
                'id' => $producto->estatus->id,
                'nombre' => $producto->estatus->nombre
            ],
            'categoria' => [
                'id' => $producto->categoria->id,
                'nombre' => $producto->categoria->nombre,
            ]
        ]);
    }
}
