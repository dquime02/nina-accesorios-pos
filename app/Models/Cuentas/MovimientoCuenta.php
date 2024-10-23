<?php

namespace App\Models\Cuentas;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MovimientoCuenta extends Model
{
    use HasFactory;

    protected $table = 'movimientos_cuentas';

    public function categoriaMovimiento()
    {
        return $this->belongsTo(CategoriaMovimiento::class, 'categoria_movimiento_id');
    }
}
