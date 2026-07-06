<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StudentProjectResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     */
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'title'       => $this->title,
            'student_name' => $this->student_name,
            'description' => $this->description,
            'image_url' => $this->image_url
    ? asset('storage/' . $this->image_url)
    : null,


            'department' => [
                'id'    => $this->department?->id,
                'title' => $this->department?->title,
            ],

            'class' => [
                'id'   => $this->classes?->id,
                'name' => $this->classes?->name,
            ],
        ];
    }
}
