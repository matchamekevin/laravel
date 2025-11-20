<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Class ProduitResource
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
    public function toArray($request)
    {
        return [
            'id' => $this->id_produit, // Clé primaire
            'titre' => $this->titre, // Nom du produit
            'description' => $this->description, // Détails du produit
            'prix' => $this->prix, // Prix unitaire
            'statut' => $this->statut, // Statut commercial (disponible, indisponible)
            'date_creation' => $this->date_creation, // Date d'enregistrement

            // Relations
            'pays' => $this->pays->nom_pays ?? null, // Nom du pays associé
            'images' => ImageResource::collection($this->images), // Liste des images (via morphMany)
            'commentaires' => CommentaireResource::collection($this->commentaires), // Liste des commentaires
        ];
    }
}