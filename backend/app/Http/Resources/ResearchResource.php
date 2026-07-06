<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ResearchResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            "id"           => $this->id,
            "title"        => $this->title,
            "description"  => $this->description,
            "author_name"  => $this->author_name,
            "img_url"    => $this->img_url ?url("storage/".$this->img_url):null,
            "publish_date" => $this->publish_date,
        ];
    }
}
