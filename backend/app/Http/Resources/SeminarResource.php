<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SeminarResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'title'       => $this->title,
            'description' => $this->description,
            'speaker'     => $this->speaker,
            'date'        => $this->date,
            'time'        => $this->time,
            'location'    => $this->location,
            'image'       => $this->image
                ? url('storage/' . $this->image)
                : null,
        ];
    }
}
