<?php

namespace App\Models\Productos;

use App\Models\Fotos\Foto;
use App\Models\Proveedores\Proveedor;
use App\Models\User;
use App\Models\Ventas\DetalleVenta;
use App\Traits\UsuarioCreacionModificacion;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Producto extends Model
{
    use HasFactory, SoftDeletes, UsuarioCreacionModificacion;

    protected $table = 'productos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];

    public function getFotoAttribute()
    {
        return $this->fotoPrincipal?->foto?->link ?? null;
    }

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

    public function productosApartados()
    {
        return $this->hasMany(ProductoApartado::class, 'producto_id');
    }

    public function detallesVentas()
    {
        return $this->hasMany(DetalleVenta::class, 'producto_id');
    }

    public function galeriaProducto()
    {
        return $this->hasManyThrough(
            Foto::class,
            FotoProducto::class,
            'producto_id',
            'id',
            'id',
            'foto_id'
        );
    }

    public function fotoPrincipal()
    {
        return $this->hasOne(FotoProducto::class, 'producto_id')
                    ->where('principal', true)
                    ->with('foto');
    }
}
