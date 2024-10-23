<?php

namespace App\Models\Productos;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CategoriaProducto extends Model
{
    use HasFactory;

    protected $table = 'categorias_productos';

    public function categoriaProductoPadre()
    {
        return $this->belongsTo(CategoriaProducto::class, 'categoria_padre_id');
    }

    public function categoriasProductosHijos()
    {
        return $this->hasMany(CategoriaProducto::class, 'categoria_padre_id');
    }
}
