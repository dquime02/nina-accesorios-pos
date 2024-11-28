<?php

namespace App\Http\Requests\Productos;

use Illuminate\Foundation\Http\FormRequest;

class ProductoUpdateRequest extends FormRequest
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
            // 'foto_file' => 'nullable|file|mimes:jpg,png',
            'estatus_id' => ['required', 'numeric'],
            'categoria_id' => ['required', 'numeric'],
            'proveedor_id' => ['nullable', 'numeric'],
        ];
    }

    public function messages()
    {
        return [
            'nombre.required' => 'El campo nombre es requerido.',
            'nombre.max' => 'El límite para el campo nombre es de 100 carácteres.',
            'costo.numeric' => 'El campo costo debe ser un número.',
            'precio.numeric' => 'El campo precios debe ser un número.',
            'stock.required' => 'El campo stock es requerido.',
            'stock.numeric' => 'El campo nombre debe ser un número.',
            'codigo_barras.max' => 'El límite para el campo código de barras es de 20 carácteres..',
            'sku.max' => 'El límite para el campo SKU es de 20 carácteres.',
            'estatus_id.required' => 'El campo estatus es requerido.',
            'estatus_id.numeric' => 'El campo estatus debe ser un estatus válido.',
            'categoria_id.required' => 'El campo categoria es requerido.',
            'categoria_id.numeric' => 'El campo categoría debe ser una categoría válida.',
            'proveedor_id.numeric' => 'El campo proveedor debe ser un proveedor válido.',
        ];
    }
}
