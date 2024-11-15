<?php

namespace App\Models\Ventas;

use App\Models\Clientes\Cliente;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Venta extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'clientes';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function estatus()
    {
        return $this->belongsTo(EstatusVenta::class, 'estatus_id');
    }

    public function cliente()
    {
        return $this->belongsTo(Cliente::class, 'cliente_id');
    }

    public function usuarioCreacion()
    {
        return $this->belongsTo(User::class, 'usuario_creacion_id');
    }

    public function usuarioModificacion()
    {
        return $this->belongsTo(User::class, 'usuario_modificacion_id');
    }

    public function movimientosCuentasVentas()
    {
        return $this->hasMany(MovimientoCuentaVenta::class, 'venta_id');
    }

    public function detallesVentas()
    {
        return $this->hasMany(DetalleVenta::class, 'venta_id');
    }
}
