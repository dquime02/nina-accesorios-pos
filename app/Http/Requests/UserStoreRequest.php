<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'nombres' => ['required', 'max:100'],
            'apellido_paterno' => ['required', 'max:50'],
            'apellido_paterno' => ['nullable', 'max:50'],
            'correo_electronico' => ['required', 'max:50', 'email', Rule::unique('users')],
            'password' => ['nullable']
        ];
    }
}
