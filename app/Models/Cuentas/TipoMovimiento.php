<?php

namespace App\Models\Cuentas;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TipoMovimiento extends Model
{
    use HasFactory;

    protected $table = 'tipos_movimientos';

    public function categoriasMovimientos()
    {
        return $this->hasMany(CategoriaMovimiento::class, 'tipo_movimiento_id');
    }
}
