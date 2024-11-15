<?php

namespace App\Models\Clientes;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class DireccionCliente extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'direcciones_clientes';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];
}
