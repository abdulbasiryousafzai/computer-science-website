<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class TopStudentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized.
     */
    public function authorize(): bool
    {
        return true; // change if using authorization
    }

    /**
     * Validation rules
     */
    public function rules(): array
    {
        return [
            'name'          => 'required|string|max:255',
            'classes_id'    => 'required|exists:classes,id',
            'department_id' => 'required|exists:departments,id',
            'image'         => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ];
    }

    /**
     * Custom messages (optional)
     */
    public function messages(): array
    {
        return [
            'name.required'          => 'Student name is required',
            'classes_id.required'    => 'Class is required',
            'department_id.required' => 'Department is required',
            'image.image'            => 'File must be an image',
            'image.mimes'            => 'Image must be jpeg, png, jpg, or gif',
        ];
    }
}
