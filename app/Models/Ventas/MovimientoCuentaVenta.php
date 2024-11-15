<?php

namespace App\Models\Ventas;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MovimientoCuentaVenta extends Model
{
    use HasFactory;

    protected $table = 'movimientos_cuentas_ventas';
    protected $guarded = ['id', 'created_at', 'updated_at'];

    // RELACIONES
    public function venta()
    {
        return $this->belongsTo(Venta::class, 'venta_id');
    }
}
