<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SubjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'                => $this->id,
            'subject_name'      => $this->subject_name,
            'short_description' => $this->short_description,
            'image_url'         => $this->image_url,
            'semester' => [
                'id'   => $this->semester?->id,
                'name' => $this->semester?->semester_name,
            ],
            'class' => [
                'id'   => $this->classes?->id,
                'name' => $this->classes?->name,
            ],
        ];
    }
}
