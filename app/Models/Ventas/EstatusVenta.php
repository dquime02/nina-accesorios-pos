<?php

namespace App\Models\Ventas;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EstatusVenta extends Model
{
    use HasFactory;

    protected $table = 'estatus_ventas';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function ventas()
    {
        return $this->hasMany(Venta::class, 'estatus_id');
    }
}
