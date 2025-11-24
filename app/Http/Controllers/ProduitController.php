<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use App\Http\Requests\ProduitRequest;
use App\Http\Resources\ProduitResource;
use App\Services\ProduitService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * ProduitController
 *
 * Contrôleur REST pour la gestion des produits.
 * Gère les opérations CRUD via l'API.
 */
class ProduitController extends Controller
{
    protected ProduitService $service;

    /**
     * Injection du service métier ProduitService.
     */
    public function __construct(ProduitService $service)
    {
        $this->service = $service;
    }

    /**
     * Liste tous les produits avec leurs relations + filtres.
     *
     * @param Request $request
     * @return \Illuminate\Http\Resources\Json\AnonymousResourceCollection
     */
    public function index(Request $request)
    {
        $filters = [
            'id_pays'  => $request->query('id_pays'),
            'statut'   => $request->query('statut'),
            'prix_min' => $request->query('prix_min'),
            'prix_max' => $request->query('prix_max'),
        ];

        return ProduitResource::collection($this->service->getCatalogue($filters));
    }

    public function show(int $id)
    {
        $produit = $this->service->getById($id);

        if (!$produit) {
            return response()->json(['message' => 'Produit introuvable'], 404);
        }

        return new ProduitResource($produit);
    }

    public function store(ProduitRequest $request)
    {
        $produit = $this->service->create($request->validated());
        return new ProduitResource($produit);
    }

    public function update(ProduitRequest $request, int $id): JsonResponse
    {
        $produit = Produit::find($id);

        if (!$produit) {
            return response()->json(['message' => 'Produit introuvable'], 404);
        }

        $updated = $this->service->update($produit, $request->validated());

        return response()->json(new ProduitResource($updated), 200);
    }

    public function destroy(int $id): JsonResponse
    {
        $produit = Produit::find($id);

        if (!$produit) {
            return response()->json(['message' => 'Produit introuvable'], 404);
        }

        $this->service->delete($produit);

        return response()->json(['message' => 'Produit supprimé avec succès'], 200);
    }

    /**
     * Restaure un produit supprimé (SoftDeletes).
     *
     * @param int $id
     * @return JsonResponse
     */
    public function restore(int $id): JsonResponse
    {
        $produit = \App\Models\Produit::withTrashed()->find($id);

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