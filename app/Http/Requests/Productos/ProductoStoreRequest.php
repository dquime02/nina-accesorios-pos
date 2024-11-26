<?php

namespace App\Http\Requests\Productos;

use Illuminate\Foundation\Http\FormRequest;

class ProductoStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:50'],
            'costo' => ['required', 'numeric'],
            'precio' => ['nullable', 'numeric'],
            'descripcion' => ['nullable'],
            'stock' => ['required', 'numeric'],
            'codigo_barras' => ['nullable', 'string', 'max:20'],
            'sku' => ['nullable', 'max:20'],
            'estatus_id' => ['required', 'numeric'],
            'categoria_id' => ['required', 'numeric'],
            'proveedor_id' => ['nullable', 'numeric'],
        ];
    }

    // public function messages()
    // {
    //     return [
    //         'nombre.required'
    //     ];
    // }
}
