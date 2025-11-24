<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

/**
 * ImageResource
 *
 * Formate les réponses JSON pour les images liées à un produit, une formation ou un blog.
 */
class ImageResource extends JsonResource
{
    /**
     * Transforme le modèle Image en tableau JSON.
     *
     * @param \Illuminate\Http\Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id_image'       => $this->id_image,
            'url'            => $this->url,
            'path'           => $this->path,
            'alt'            => $this->alt,
            'imageable_type' => $this->imageable_type,
            'imageable_id'   => $this->imageable_id,
        ];
    }
}