<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use StudentProjectResource;

class ClassesResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
                 return [
            'id' => $this->id,
             'name' => $this->name,
             // Relationships (loaded conditionally)
             'student_projects' => StudentProjectResource::collection($this->whenLoaded('studentProjects'))
         ];
    }
}
