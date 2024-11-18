<?php

namespace App\Http\Resources\Productos;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class CategoriaProductoCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request)
    {
        return $this->collection->map(fn ($categoria) => [
            'id' => $categoria->id,
            'nombre' => $categoria->nombre,
            'nombre_completo' => $categoria->nombreCompleto,
            'descripcion' => $categoria->descripcion,
            'created_at' => $categoria->created_at,
            'updated_at' => $categoria->updated_at
        ]);
    }
}
