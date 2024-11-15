<?php

namespace App\Models\Productos;

use App\Models\Fotos\Foto;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class FotoProducto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'fotos_productos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function producto()
    {
        return $this->belongsTo(Producto::class, 'producto_id');
    }

    public function foto()
    {
        return $this->belongsTo(Foto::class, 'foto_id');
    }

    // has ...
}
