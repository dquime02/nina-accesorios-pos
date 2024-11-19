<?php

namespace App\Http\Resources\Proveedores;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ProveedoresIndexCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request)
    {
        return $this->collection->map(fn ($proveedor) => [
            'id' => $proveedor->id,
            'nombre' => $proveedor->nombre,
        ]);
    }
}
