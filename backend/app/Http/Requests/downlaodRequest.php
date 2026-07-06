<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class downlaodRequest extends FormRequest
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
        // We'll treat PUT/PATCH as update, POST as create.
        $isUpdate = $this->isMethod('put') || $this->isMethod('patch');

        return [
            'title' => ['string', 'required'],
            'description' => ['string', 'required'],
            'file' => [
                // Required on store/create, optional on update
                ($isUpdate ? 'nullable' : 'required'),
                'file',
                'mimes:pdf',
                'max:5120', // 5 MB
            ],
        ];
    }
}
