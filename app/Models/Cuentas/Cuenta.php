<?php

namespace App\Models\Cuentas;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cuenta extends Model
{
    use HasFactory;

    protected $table = 'cuentas';
    protected $guarded = ['id', 'created_at', 'updated_at'];

    // RELACIONES
    public function movimientosCuentas()
    {
        return $this->hasMany(MovimientoCuenta::class, 'cuenta_id');
    }
}
