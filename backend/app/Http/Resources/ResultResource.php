<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ResultResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            // Just the stored file name / path
            'result_file' => $this->result_file,

            'subject' => [
                'id'   => $this->subject?->id,
                'name' => $this->subject?->subject_name,
            ],

            'classes' => [
                'id'   => $this->classes?->id,
                'name' => $this->classes?->name,
            ],

            'semester' => [
                'id'   => $this->semester?->id,
                'name' => $this->semester?->semester_name,
            ],
        ];
    }
}
