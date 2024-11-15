<?php

namespace App\Models\Productos;

use App\Models\Proveedores\Proveedor;
use App\Models\User;
use App\Models\Ventas\DetalleVenta;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Producto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'productos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    // RELACIONES
    public function estatus()
    {
        return $this->belongsTo(EstatusProducto::class, 'estatus_producto_id');
    }

    public function categoria()
    {
        return $this->belongsTo(CategoriaProducto::class, 'categoria_producto_id');
    }

    public function proveedor()
    {
        return $this->belongsTo(Proveedor::class, 'proveedor_id');
    }

    public function usuarioCreacion()
    {
        return $this->belongsTo(User::class, 'usuario_creacion_id');
    }

    public function usuarioModificacion()
    {
        return $this->belongsTo(User::class, 'usuario_modificacion_id');
    }

    public function productosApartados()
    {
        return $this->hasMany(ProductoApartado::class, 'producto_id');
    }

    public function fotosProductos()
    {
        return $this->hasMany(FotoProducto::class, 'producto_id');
    }

    public function detallesVentas()
    {
        return $this->hasMany(DetalleVenta::class, 'producto_id');
    }
}
