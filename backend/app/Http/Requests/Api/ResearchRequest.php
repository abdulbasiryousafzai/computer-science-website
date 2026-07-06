<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class ResearchRequest extends FormRequest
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
            "title" =>["required","string"],
            "description" =>["required","string"],
            "author_name" =>["required","string"],
            "img_url" =>["nullable","image","mimes:png,jpg,jpeg,webp"],
            "publish_date" =>["required","date"],

        ];
    }
}
