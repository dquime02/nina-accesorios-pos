<?php

namespace App\Models\Proveedores;

use App\Models\Contactos\Direccion;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class DireccionProveedor extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'direcciones_proveedores';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function proveedor()
    {
        return $this->belongsTo(Proveedor::class, 'proveedor_id');
    }

    public function direccion()
    {
        return $this->belongsTo(Direccion::class, 'direccion_id');
    }
}
