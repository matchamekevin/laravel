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
     * Récupère tous les produits avec leurs relations + filtres optionnels.
     * - Charge les relations pays, images et commentaires.
     *
     * @param array $filters
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getCatalogue(array $filters = [])
    {
        $query = Produit::with(['pays', 'images', 'commentaires'])
                        ->orderByDesc('date_creation');

        // Filtre par pays
        if (!empty($filters['id_pays'])) {
            $query->where('id_pays', $filters['id_pays']);
        }

        // Filtre par statut
        if (!empty($filters['statut'])) {
            $query->where('statut', $filters['statut']);
        }

        // Filtre par prix minimum
        if (!empty($filters['prix_min'])) {
            $query->where('prix', '>=', $filters['prix_min']);
        }

        // Filtre par prix maximum
        if (!empty($filters['prix_max'])) {
            $query->where('prix', '<=', $filters['prix_max']);
        }

        return $query->get();
    }

    /**
     * Récupère un produit par son ID avec ses relations.
     *
     * @param int $id
     * @return Produit|null
     */
    public function getById(int $id): ?Produit
    {
        return Produit::with(['pays', 'images', 'commentaires'])->find($id);
    }

    /**
     * Crée un nouveau produit.
     *
     * @param array $data
     * @return Produit
     */
    public function create(array $data): Produit
    {
        $produit = Produit::create($data);
        return $produit->fresh(['pays', 'images', 'commentaires']); // recharge les relations
    }

    /**
     * Met à jour un produit existant.
     *
     * @param Produit $produit
     * @param array $data
     * @return Produit
     */
    public function update(Produit $produit, array $data): Produit
    {
        $produit->update($data);
        return $produit->fresh(['pays', 'images', 'commentaires']); // recharge les relations
    }

    /**
     * Supprime un produit.
     * - Si SoftDeletes est activé, suppression logique.
     * - Sinon, suppression physique.
     *
     * @param Produit $produit
     * @param bool $force
     * @return bool|null
     */
    public function delete(Produit $produit, bool $force = false): ?bool
    {
        if ($force) {
            return $produit->forceDelete(); // suppression définitive
        }

        return $produit->delete(); // suppression logique (soft delete)
    }

    /**
     * Restaure un produit supprimé logiquement.
     *
     * @param int $id
     * @return Produit|null
     */
    public function restore(int $id): ?Produit
    {
        $produit = Produit::withTrashed()->find($id);

        if ($produit && $produit->deleted_at !== null) {
            $produit->restore();
            return $produit->fresh(['pays', 'images', 'commentaires']);
        }

        return null;
    }

    /**
     * Supprime définitivement un produit (force delete).
     *
     * @param int $id
     * @return bool
     */
    public function forceDelete(int $id): bool
    {
        $produit = Produit::withTrashed()->find($id);

        if ($produit) {
            return (bool) $produit->forceDelete();
        }

        return false;
    }
}