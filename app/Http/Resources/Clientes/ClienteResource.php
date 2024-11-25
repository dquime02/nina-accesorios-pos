<?php

namespace App\Http\Resources\Clientes;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ClienteResource extends JsonResource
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
            'apellido_paterno' => $this->apellido_paterno,
            'apellido_materno' => $this->apellido_materno,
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
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'deleted_at' => $this->deleted_at
        ];
    }
}
