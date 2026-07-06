<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class SubjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // allow all users
    }

    public function rules(): array
    {
        return [
            'subject_name' => 'required|string|max:255',
            'classes_id' => 'required|exists:classes,id',
            'semester_id' => 'required|exists:semesters,id',
            'short_description' => 'nullable|string',
            'image_url' => 'nullable|image|max:2048', // optional, max 2MB
        ];
    }
}
