<?php

namespace App\Models\Proveedores;

use App\Models\Contactos\CorreoElectronico;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CorreoElectronicoProveedor extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'correos_electronicos_proveedores';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function proveedor()
    {
        return $this->belongsTo(Proveedor::class, 'proveedor_id');
    }

    public function correoElectronico()
    {
        return $this->belongsTo(CorreoElectronico::class, 'correo_electronico_id');
    }
}
