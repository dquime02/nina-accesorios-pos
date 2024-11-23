<?php

namespace App\Http\Resources\Proveedores;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProveedorResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request)
    {
        return [
            'id' => $this->id,
            'nombre' => $this->nombre,
            'telefonos' => $this->telefonos->map(fn ($telefono) => [
                'id' => $telefono->id,
                'numero' => $telefono->numero
            ]),
            'correos_electronicos' => $this->correosElectronicos->map(fn ($correo) => [
                'id' => $correo->id,
                'correo_electronico' => $correo->correo_electronico
            ]),
            'direcciones' => $this->direcciones->map(fn ($direccion) => [
                'id' => $direccion->id,
                'calle' => $direccion->calle,
                'colonia' => $direccion->colonia,
                'codigo_postal' => $direccion->codigo_postal,
                'ciudad' => $direccion->ciudad,
                'estado' => $direccion->estado,
                'ubicacion' => $direccion->ubicacion,
            ]),
            'paginas_web' => $this->paginasWeb->map(fn ($pagina) => [
                'id' => $pagina->id,
                'url' => $pagina->url,
                'descripcion' => $pagina->descripcion,
            ]),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'deleted_at' => $this->deleted_at
        ];
    }
}
