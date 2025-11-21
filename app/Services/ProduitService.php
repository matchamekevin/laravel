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
     * Récupère tous les produits avec leurs relations.
     * - Charge les relations pays, images et commentaires.
     */
    public function getCatalogue()
    {
        return Produit::with(['pays', 'images', 'commentaires'])
                      ->orderByDesc('date_creation')
                      ->get();
    }

    /**
     * Récupère un produit par son ID avec ses relations.
     *
     * @param int $id
     * @return Produit|null
     */
    public function getById($id)
    {
        return Produit::with(['pays', 'images', 'commentaires'])->find($id);
    }

    /**
     * Crée un nouveau produit.
     *
     * @param array $data
     * @return Produit
     */
    public function create(array $data)
    {
        $produit = Produit::create($data);
        return $produit->fresh(['pays', 'images', 'commentaires']); // ✅ recharge les relations
    }

    /**
     * Met à jour un produit existant.
     *
     * @param Produit $produit
     * @param array $data
     * @return Produit
     */
    public function update(Produit $produit, array $data)
    {
        $produit->update($data);
        return $produit->fresh(['pays', 'images', 'commentaires']); // ✅ recharge les relations
    }

    /**
     * Supprime un produit.
     *
     * @param Produit $produit
     * @return bool
     */
    public function delete(Produit $produit)
    {
        return $produit->delete(); // ✅ suppression physique
    }
}