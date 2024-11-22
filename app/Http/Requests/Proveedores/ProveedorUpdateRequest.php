<?php

namespace App\Http\Requests\Proveedores;

use Illuminate\Foundation\Http\FormRequest;

class ProveedorUpdateRequest extends FormRequest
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
            // TELEFONOS
            'telefonos' => ['nullable', 'array'],
            'telefonos.*' => ['required', 'array'],
            'telefonos.*.id' => ['required', 'numeric'],
            'telefonos.*.numero' => ['required', 'string', 'digits:10'],
            // CORREOS ELECTRÓNICOS
            'correos_electronicos' => ['nullable', 'array'],
            'correos_electronicos.*' => ['required', 'array'],
            'correos_electronicos.*.id' => ['required', 'numeric'],
            'correos_electronicos.*.correo_electronico' => ['required', 'string', 'email'],
            // DIRECCIONES
            'direcciones' => ['nullable', 'array'],
            'direcciones.*' => ['required', 'array'],
            'direcciones.*.id' => ['required', 'numeric'],
            'direcciones.*.calle' => ['required', 'string', 'max:100'],
            'direcciones.*.colonia' => ['nullable', 'max:30'],
            'direcciones.*.codigo_postal' => ['nullable', 'max:10'],
            'direcciones.*.ciudad' => ['nullable', 'max:30'],
            'direcciones.*.estado' => ['nullable', 'max:30'],
            'direcciones.*.ubicacion' => ['nullable', 'url'],
            // PAGINAS WEB
            'paginas_web' => ['nullable', 'array'],
            'paginas_web.*' => ['required', 'array'],
            'paginas_web.*.id' => ['required', 'numeric'],
            'paginas_web.*.url' => ['required', 'url'],
            'paginas_web.*.descripcion' => ['nullable', 'string'],
        ];
    }

    public function messages()
    {
        return [
            'nombre.required' => 'El campo nombre es requerido.',
            'nombre.max' => 'El límite para el campo nombre es de 100 carácteres.',
            // TELEFONOS
            'telefonos.array' => 'Teléfonos debe ser un array.',
            'telefonos.*.numero.required' => 'El campo número es requerido.',
            'telefonos.*.numero.digits' => 'El número debe de ser un número válido de 10 carácteres.',
            // CORREOS ELECTRONICOS
            'correos_electronicos.array' => 'Correos electrónicos debe ser un array.',
            'correos_electronicos.*.correo_electronico.required' => 'El campo correo electrónico es requerido.',
            'correos_electronicos.*.correo_electronico.email' => 'El campo correo electrónico debe ser un correo válido.',
            // DIRECCIONES
            'direcciones.array' => 'Direcciones debe ser un array.',
            'direcciones.*.calle.required' => 'El campo calle es requerido.',
            'direcciones.*.calle.max' => 'El límite para el campo calle es de 100 carácteres.',
            'direcciones.*.colonia.max' => 'El límite para el campo colonia es de 30 carácteres.',
            'direcciones.*.codigo_postal.max' => 'El límite para el campo código postal es de 10 carácteres.',
            'direcciones.*.ciudad.max' => 'El límite para el campo ciudad es de 30 carácteres.',
            'direcciones.*.estado.max' => 'El límite para el campo estados es de 30 carácteres.',
            'direcciones.*.ubicacion.url' => 'El campo ubicación debe ser un formato válido.',
            // PAGINAS WEB
            'paginas_web.array' => 'Url debe ser un array.',
            'paginas_web.*.url.required' => 'El campo url es requerido.',
            'paginas_web.*.url.url' => 'El campo url debe ser un formato válido.',
        ];
    }
}
