<?php

namespace App\Models\Contacto;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CorreoElectronico extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'correos_electronicos';
    protected $guarded = ['id', 'created_at', 'updated_at', 'deleted_at'];
}
