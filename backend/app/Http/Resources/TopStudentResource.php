<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class TopStudentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     */
    public function toArray($request): array
    {
        return [
            'id'           => $this->id,
            'name'         => $this->name,
            'classes_id'   => $this->classes_id,
            'department_id'=> $this->department_id,
            'image'        => $this->image ? asset('storage/' . $this->image) : null,
            'department'   => $this->department ? [
                'id'    => $this->department->id,
                'title' => $this->department->title,
            ] : null,
            'class'        => $this->classes ? [
                'id'   => $this->classes->id,
                'name' => $this->classes->name,
            ] : null,
        ];
    }
}
