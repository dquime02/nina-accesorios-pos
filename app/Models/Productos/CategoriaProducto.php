<?php

namespace App\Models\Productos;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CategoriaProducto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'categorias_productos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    public function loadPadres()
    {
        $categoria = $this;

        while ($categoria->categoriaProductoPadre) {
            $categoria->load('categoriaProductoPadre');

            $categoria = $categoria->categoriaProductoPadre;
        }
    }

    public function getNombreCompletoAttribute()
    {
        $nombres = [];
        $categoriaActual = $this;

        while ($categoriaActual) {
            array_unshift($nombres, $categoriaActual->nombre);
            $categoriaActual = $categoriaActual->categoriaProductoPadre;
        }

        return implode(' / ', $nombres);
    }

    // RELACIONES
    public function categoriaProductoPadre()
    {
        return $this->belongsTo(CategoriaProducto::class, 'categoria_padre_id');
    }

    public function categoriasProductosHijos()
    {
        return $this->hasMany(CategoriaProducto::class, 'categoria_padre_id');
    }
}
