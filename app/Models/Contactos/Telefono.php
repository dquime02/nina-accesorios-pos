<?php

namespace App\Models\Contactos;

use App\Models\Clientes\Cliente;
use App\Models\Clientes\TelefonoCliente;
use App\Models\Proveedores\TelefonoProveedor;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Telefono extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'telefonos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function cliente()
    {
        return $this->hasOneThrough(
            Cliente::class,
            TelefonoCliente::class,
            'telefono_id',
            'id',
            'id',
            'cliente_id'
        );
    }

    public function proveedor()
    {
        return $this->hasOneThrough(
            Cliente::class,
            TelefonoProveedor::class,
            'telefono_id',
            'id',
            'id',
            'proveedor_id'
        );
    }
}
