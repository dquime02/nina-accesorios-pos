<?php

namespace App\Http\Requests\Proveedores;

use Illuminate\Foundation\Http\FormRequest;

class ProveedorStoreRequest extends FormRequest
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
            'nombre'=> ['required', 'max:100'],
            'telefonos' => ['nullable', 'array'],
            'telefonos.*' => ['required', 'array'],
            'telefonos.*.telefono' => ['required', 'string', 'digits:10']
        ];
    }

    public function messages()
    {
        return [
            'nombre.required' => 'El campo nombre es requerido.',
            'nombre.max' => 'El límite de carácteres para el campo nombre es de 100 carácteres.',
            'telefonos.array' => 'Teléfonos debe ser un array.',
            'telefonos.*.telefono.required' => 'El campo teléfono es obligatorio.',
            'telefonos.*.telefono.digits' => 'El teléfono debe de ser un número válido de 10 carácteres.',
        ];
    }
}
