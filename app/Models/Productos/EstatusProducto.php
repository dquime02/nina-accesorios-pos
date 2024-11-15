<?php

namespace App\Models\Productos;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class EstatusProducto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'estatus_productos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    // belongsTo ...

    public function productos()
    {
        return $this->hasMany(Producto::class, 'estatus_producto_id');
    }
}
