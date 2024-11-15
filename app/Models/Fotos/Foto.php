<?php

namespace App\Models\Fotos;

use App\Models\Productos\FotoProducto;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Foto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'fotos_productos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    // belongsTo ...

    public function fotosProductos()
    {
        return $this->hasMany(FotoProducto::class, 'foto_id');
    }
}
