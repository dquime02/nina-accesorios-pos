<?php

namespace App\Http\Resources\Productos;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductoDetailsResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nombre' => $this->nombre,
            'costo' => $this->costo,
            'precio' => $this->precio,
            'stock' => $this->stock,
            'descripcion' => $this->descripcion,
            'sku' => $this->sku,
            'foto' => $this->foto,
            'estatus' => [
                'id' => $this->estatus->id,
                'nombre' => $this->estatus->nombre
            ],
            'categoria' => [
                'id' => $this->categoria->id,
                'nombre' => $this->categoria->nombre,
                'nombre_completo' => $this->categoria->nombreCompleto
            ],
            'proveedor' => $this->proveedor ? [
                'id' => $this->proveedor->id,
                'nombre' => $this->proveedor->nombre
            ] : [],
        ];
    }
}
