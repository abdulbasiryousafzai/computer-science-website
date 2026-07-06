<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SemesterResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'            => $this->id,
            'semester_name' => $this->semester_name,
            'classes_id'    => $this->classes_id,

            // optional relations
            'class'    => $this->whenLoaded('classes'),
            'subjects' => $this->whenLoaded('subjects'),
        ];
    }
}
