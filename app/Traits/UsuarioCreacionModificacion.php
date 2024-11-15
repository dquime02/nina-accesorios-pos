<?php

namespace App\Traits;

use App\Models\User;

trait UsuarioCreacionModificacion
{
    public function usuarioCreacion()
    {
        return $this->belongsTo(User::class, 'usuario_creacion_id');
    }

    public function usuarioModificacion()
    {
        return $this->belongsTo(User::class, 'usuario_modificacion_id');
    }
}
