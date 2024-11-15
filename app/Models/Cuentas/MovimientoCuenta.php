<?php

namespace App\Models\Cuentas;

use App\Models\Ventas\MovimientoCuentaVenta;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MovimientoCuenta extends Model
{
    use HasFactory;

    protected $table = 'movimientos_cuentas';
    protected $guarded = ['id', 'created_at', 'updated_at'];

    // RELACIONES
    public function cuenta()
    {
        return $this->belongsTo(Cuenta::class, 'cuenta_id');
    }

    public function categoriaMovimiento()
    {
        return $this->belongsTo(CategoriaMovimiento::class, 'categoria_movimiento_id');
    }

    public function movimientosCuentasVentas()
    {
        return $this->hasMany(MovimientoCuentaVenta::class, 'movimiento_cuenta_id');
    }
}
