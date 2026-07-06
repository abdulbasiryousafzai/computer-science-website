<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class ResultRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'subject_id'  => ['required', 'exists:subjects,id'],
            'classes_id'  => ['required', 'exists:classes,id'],
            'semester_id' => ['required', 'exists:semesters,id'],

            // PDF file validation
            'result_file' => [
                'required',
                'file',
                'mimes:pdf',
                'max:5120' // 5 MB
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'subject_id.required'  => 'Subject is required.',
            'classes_id.required'  => 'Class is required.',
            'semester_id.required' => 'Semester is required.',
            'result_file.required' => 'Result PDF file is required.',
            'result_file.mimes'    => 'Only PDF files are allowed.',
        ];
    }
}
