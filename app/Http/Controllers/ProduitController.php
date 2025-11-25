<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProduitRequest;
use App\Http\Resources\ProduitResource;
use App\Models\Produit;
use App\Services\ProduitService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * ProduitController
 * Contrôleur REST pour la gestion des produits.
 */
class ProduitController extends Controller
{
    protected ProduitService $service;

    public function __construct(ProduitService $service)
    {
        $this->service = $service;
    }

    /**
     * GET /api/produits : liste tous les produits avec filtres et relations
     */
    public function index(Request $request)
    {
        $filters = [
            'id_pays'  => $request->query('id_pays'),
            'statut'   => $request->query('statut'),
            'prix_min' => $request->query('prix_min'),
            'prix_max' => $request->query('prix_max'),
        ];

        $produits = $this->service->getCatalogue($filters);

        return ProduitResource::collection($produits);
    }

    /**
     * GET /api/produits/{id} : récupérer un produit avec ses relations
     */
    public function show(int $id)
    {
        $produit = $this->service->getById($id);

        if (!$produit) {
            return response()->json(['message' => 'Produit introuvable'], 404);
        }

        return new ProduitResource($produit);
    }

    /**
     * POST /api/produits : créer un produit
     */
    public function store(ProduitRequest $request)
    {
        $produit = $this->service->create($request->validated());

        return new ProduitResource($produit->load(['pays', 'images', 'commentaires']));
    }

    /**
     * PUT /api/produits/{id} : mettre à jour un produit
     */
    public function update(ProduitRequest $request, int $id): JsonResponse
    {
        $produit = $this->service->getById($id);

        if (!$produit) {
            return response()->json(['message' => 'Produit introuvable'], 404);
        }

        $updated = $this->service->update($produit, $request->validated());

        return response()->json(new ProduitResource($updated->load(['pays', 'images', 'commentaires'])), 200);
    }

    /**
     * DELETE /api/produits/{id} : suppression logique
     */
    public function destroy(int $id): JsonResponse
    {
        $produit = $this->service->getById($id);

        if (!$produit) {
            return response()->json(['message' => 'Produit introuvable'], 404);
        }

        $this->service->delete($produit);

        return response()->json(['message' => 'Produit supprimé avec succès'], 200);
    }

    /**
     * PATCH /api/produits/{id}/restore : restauration d’un produit supprimé
     */
    public function restore(int $id): JsonResponse
    {
        $produit = Produit::withTrashed()->find($id);

        if (!$produit) {
            return response()->json(['message' => 'Produit introuvable'], 404);
        }

        if ($produit->deleted_at === null) {
            return response()->json(['message' => 'Produit déjà actif'], 400);
        }

        $produit->restore();

        return response()->json(['message' => 'Produit restauré avec succès'], 200);
    }
}