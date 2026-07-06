<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class FinalYearProjectResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'students_names' => $this->students_names,
            'description' => $this->description,
            'image_url' => $this->image_url ? asset('storage/'.$this->image_url) : null,
            'project_year' => $this->project_year,
            'department_id' => $this->department_id,
            'department' => new DepartmentResource($this->whenLoaded('department')),
        ];
    }
}
