<?php

namespace App\Models\Proveedores;

use App\Models\Contacto\CorreoElectronico;
use App\Models\Contacto\Direccion;
use App\Models\Contacto\Telefono;
use App\Models\Productos\Producto;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Proveedor extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'provedores';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function usuarioCreacion()
    {
        return $this->belongsTo(User::class, 'usuario_creacion_id');
    }

    public function usuarioModificacion()
    {
        return $this->belongsTo(User::class, 'usuario_modificacion_id');
    }

    public function productos()
    {
        return $this->hasMany(Producto::class, 'estatus_producto_id');
    }

    public function paginasWeb()
    {
        return $this->hasMany(PaginaWeb::class, 'proveedor_id');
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

    public function correos_electronicos()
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
