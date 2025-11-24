<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

/**
 * CommentaireResource
 *
 * Formate les réponses JSON pour les commentaires liés à un produit,
 * une formation ou un blog.
 */
class CommentaireResource extends JsonResource
{
    /**
     * Transforme le modèle Commentaire en tableau JSON.
     *
     * @param \Illuminate\Http\Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id_commentaire'  => $this->id_commentaire,
            'contenu'         => $this->contenu,
            'note'            => $this->note,
            'date'            => $this->date ?? $this->created_at, // compatibilité si tu utilises created_at
            'auteur'          => $this->utilisateur->nom ?? null,  // nom de l'utilisateur lié
            'commentable_type'=> $this->commentable_type,
            'commentable_id'  => $this->commentable_id,
        ];
    }
}