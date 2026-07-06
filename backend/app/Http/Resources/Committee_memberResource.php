<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class Committee_memberResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            "id" => $this->id,
            "committee_id" => $this->committee_id,
            "committee" => new CommitteeResource($this->whenLoaded("committee")),
            "teacher_id" => $this->teacher_id,
            "teacher" => new TeacherResource($this->whenLoaded("teacher")),
            "role" => $this->role
        ];
    }
}
