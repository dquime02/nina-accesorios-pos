<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class UserCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function toArray($request)
    {
        return $this->collection->map(fn ($user) => [
            'id' => $user->id,
            'nombre_completo' => $user->nombre_completo,
            'correo_electronico' => $user->correo_electronico,
            'deleted_at' => $user->deleted_at,
        ]);
    }
}
