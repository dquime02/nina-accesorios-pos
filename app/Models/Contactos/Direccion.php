<?php

namespace App\Models\Contactos;

use App\Models\Clientes\Cliente;
use App\Models\Clientes\DireccionCliente;
use App\Models\Proveedores\DireccionProveedor;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Direccion extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'direcciones';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function cliente()
    {
        return $this->hasOneThrough(
            Cliente::class,
            DireccionCliente::class,
            'direccion_id',
            'id',
            'id',
            'cliente_id'
        );
    }

    public function proveedor()
    {
        return $this->hasOneThrough(
            Cliente::class,
            DireccionProveedor::class,
            'direccion_id',
            'id',
            'id',
            'proveedor_id'
        );
    }
}
