<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StudentProjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title'         => 'required|string|max:255',
            'student_name' =>"required|string",
            'description'   => 'required|string',
           'image_url'     => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'department_id' => 'required|exists:departments,id',
            'classes_id'    => 'required|exists:classes,id',
        ];
    }
}

