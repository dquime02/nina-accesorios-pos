<?php

namespace App\Models\Proveedores;

use App\Models\Contactos\CorreoElectronico;
use App\Models\Contactos\Direccion;
use App\Models\Contactos\Telefono;
use App\Models\Productos\Producto;
use App\Models\User;
use App\Traits\UsuarioCreacionModificacion;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Proveedor extends Model
{
    use HasFactory, SoftDeletes, UsuarioCreacionModificacion;

    protected $table = 'proveedores';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function productos()
    {
        return $this->hasMany(Producto::class, 'estatus_producto_id');
    }

    public function paginasWeb()
    {
        return $this->hasMany(PaginaWebProveedor::class, 'proveedor_id');
    }

    public function telefonos()
    {
        return $this->hasManyThrough(
            Telefono::class,
            TelefonoProveedor::class,
            'proveedor_id',
            'id',
            'id',
            'telefono_id'
        );
    }

    public function direcciones()
    {
        return $this->hasManyThrough(
            Direccion::class,
            DireccionProveedor::class,
            'proveedor_id',
            'id',
            'id',
            'direccion_id'
        );
    }

    public function correosElectronicos()
    {
        return $this->hasManyThrough(
            CorreoElectronico::class,
            CorreoElectronicoProveedor::class,
            'proveedor_id',
            'id',
            'id',
            'correo_electronico_id'
        );
    }
}
