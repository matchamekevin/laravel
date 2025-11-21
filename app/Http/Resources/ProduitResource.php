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
            'id'            => $this->id_produit,       // Clé primaire réelle
            'titre'         => $this->titre,           // Nom du produit
            'description'   => $this->description,     // Détails du produit
            'prix'          => $this->prix,            // Prix unitaire
            'statut'        => $this->statut,          // Statut commercial
            'date_creation' => $this->date_creation,   // Champ personnalisé

            // Relations
            'pays'         => $this->relationLoaded('pays') 
                                ? optional($this->pays)->nom_pays 
                                : null, // ✅ évite les erreurs si non chargé
            'images'       => $this->relationLoaded('images') 
                                ? ImageResource::collection($this->images) 
                                : [],
            'commentaires' => $this->relationLoaded('commentaires') 
                                ? CommentaireResource::collection($this->commentaires) 
                                : [],
        ];
    }
}