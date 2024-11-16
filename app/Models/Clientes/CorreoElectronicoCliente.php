<?php

namespace App\Models\Clientes;

use App\Models\Contactos\CorreoElectronico;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CorreoElectronicoCliente extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'correos_electronicos_clientes';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function cliente()
    {
        return $this->belongsTo(Cliente::class, 'cliente_id');
    }

    public function correoElectronico()
    {
        return $this->belongsTo(CorreoElectronico::class, 'correo_electronico_id');
    }
}
