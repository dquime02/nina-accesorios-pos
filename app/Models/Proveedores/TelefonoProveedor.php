<?php

namespace App\Models\Proveedores;

use App\Models\Contactos\Telefono;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TelefonoProveedor extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'telefonos_proveedores';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function proveedor()
    {
        return $this->belongsTo(Proveedor::class, 'proveedor_id');
    }

    public function telefono()
    {
        return $this->belongsTo(Telefono::class, 'telefono_id');
    }
}
