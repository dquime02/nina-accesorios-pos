<?php

namespace App\Models\Contactos;

use App\Models\Clientes\Cliente;
use App\Models\Clientes\CorreoElectronicoCliente;
use App\Models\Proveedores\CorreoElectronicoProveedor;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CorreoElectronico extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'correos_electronicos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function cliente()
    {
        return $this->hasOneThrough(
            Cliente::class,
            CorreoElectronicoCliente::class,
            'correo_electronico_id',
            'id',
            'id',
            'cliente_id'
        );
    }

    public function proveedor()
    {
        return $this->hasOneThrough(
            Cliente::class,
            CorreoElectronicoProveedor::class,
            'correo_electronico_id',
            'id',
            'id',
            'proveedor_id'
        );
    }
}
