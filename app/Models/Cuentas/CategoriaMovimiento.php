<?php

namespace App\Models\Cuentas;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CategoriaMovimiento extends Model
{
    use HasFactory;

    protected $table = 'categorias_movimientos';
    protected $guarded = ['id', 'created_at', 'updated_at'];

    // RELACIONES
    public function tipoMovimiento()
    {
        return $this->belongsTo(TipoMovimiento::class, 'tipo_movimiento_id');
    }

    public function movimientosCuentas()
    {
        return $this->hasMany(MovimientoCuenta::class, 'categoria_movimiento_id');
    }
}
