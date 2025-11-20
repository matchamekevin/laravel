<?php
namespace App\Services;

use App\Models\Produit;

/**
 * Service métier pour la gestion des produits.
 * Contient la logique métier réutilisable.
 */
class ProduitService
{
    /**
     * Récupère tous les produits actifs avec leurs relations.
     */
    public function getCatalogue()
    {
        return Produit::where('statut', 'actif')
                      ->with(['pays', 'images'])
                      ->orderByDesc('date_creation')
                      ->get();
    }

    /**
     * Récupère un produit par son ID avec ses relations.
     */
    public function getById($id)
    {
        return Produit::with(['pays', 'images', 'commentaires'])->findOrFail($id);
    }

    /**
     * Crée un nouveau produit.
     */
    public function create(array $data)
    {
        return Produit::create($data);
    }

    /**
     * Met à jour un produit existant.
     */
    public function update(Produit $produit, array $data)
    {
        $produit->update($data);
        return $produit;
    }

    /**
     * Supprime un produit.
     */
    public function delete(Produit $produit)
    {
        return $produit->delete();
    }
}