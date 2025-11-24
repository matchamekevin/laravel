<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\ImageResource;
use App\Http\Resources\CommentaireResource;

/**
 * ProduitResource
 *
 * Formate les réponses JSON pour les produits exposés via l'API.
 * Permet de contrôler précisément les données retournées au client.
 */
class ProduitResource extends JsonResource
{
    /**
     * Transforme le modèle Produit en tableau JSON.
     *
     * @param \Illuminate\Http\Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id_produit'    => $this->id_produit,       // Clé primaire réelle
            'titre'         => $this->titre,           // Nom du produit
            'description'   => $this->description,     // Détails du produit
            'prix'          => $this->prix,            // Prix unitaire
            'statut'        => $this->statut,          // Statut commercial
            'date_creation' => $this->date_creation,   // Champ personnalisé

            // Relations (chargées uniquement si disponibles)
            'pays' => $this->when(
                $this->relationLoaded('pays'),
                fn () => [
                    'id_pays'  => $this->pays->id_pays,
                    'nom_pays' => $this->pays->nom_pays,
                ]
            ),

            'images' => $this->when(
                $this->relationLoaded('images'),
                fn () => ImageResource::collection($this->images)
            ),

            'commentaires' => $this->when(
                $this->relationLoaded('commentaires'),
                fn () => CommentaireResource::collection($this->commentaires)
            ),
        ];
    }
}