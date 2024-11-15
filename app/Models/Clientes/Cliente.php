<?php

namespace App\Models\Clientes;

use App\Models\Contacto\CorreoElectronico;
use App\Models\Contacto\Direccion;
use App\Models\Contacto\Telefono;
use App\Models\Productos\ProductoApartado;
use App\Models\User;
use App\Models\Ventas\Venta;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Cliente extends Model
{
    /** @use HasFactory<\Database\Factories\ClienteFactory> */
    use HasFactory, SoftDeletes;

    protected $table = 'clientes';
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

    public function ventas()
    {
        return $this->hasMany(Venta::class, 'cliente_id');
    }

    public function productosApartados()
    {
        return $this->hasMany(ProductoApartado::class, 'cliente_id');
    }

    public function telefonos()
    {
        return $this->hasManyThrough(
            Telefono::class,
            TelefonoCliente::class,
            'cliente_id',
            'id',
            'id',
            'telefono_id'
        );
    }

    public function direcciones()
    {
        return $this->hasManyThrough(
            Direccion::class,
            DireccionCliente::class,
            'cliente_id',
            'id',
            'id',
            'direccion_id'
        );
    }

    public function correos_electronicos()
    {
        return $this->hasManyThrough(
            CorreoElectronico::class,
            CorreoElectronicoCliente::class,
            'cliente_id',
            'id',
            'id',
            'correo_electronico_id'
        );
    }
}
