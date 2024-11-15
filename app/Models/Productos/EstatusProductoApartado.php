<?php

namespace App\Models\Productos;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class EstatusProductoApartado extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'estatus_productos_apartados';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function productosApartados()
    {
        return $this->hasMany(ProductoApartado::class, 'estatus_id');
    }
}
