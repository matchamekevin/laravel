<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

/**
 * ImageResource
 *
 * Formate les réponses JSON pour les images liées à un produit,
 * une formation ou un blog.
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
            'id'   => $this->id_image,   // ✅ clé primaire réelle
            'url'  => $this->url,        // URL publique ou chemin
            'path' => $this->path,       // ✅ chemin physique (si défini dans ton modèle)
            'alt'  => $this->alt,        // ✅ texte alternatif
            'type' => $this->imageable_type, // ✅ type du modèle lié (Produit, Formation, Blog)
            'ref'  => $this->imageable_id,   // ✅ ID du modèle lié
        ];
    }
}