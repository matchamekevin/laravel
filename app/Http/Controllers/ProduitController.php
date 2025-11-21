<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use App\Http\Requests\ProduitRequest;
use App\Http\Resources\ProduitResource;
use App\Services\ProduitService;
use Illuminate\Http\JsonResponse;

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
     * Liste tous les produits avec leurs relations.
     *
     * @return \Illuminate\Http\Resources\Json\AnonymousResourceCollection
     */
    public function index()
    {
        return ProduitResource::collection($this->service->getCatalogue());
    }

    /**
     * Affiche un produit spécifique avec ses relations.
     *
     * @param int $id
     * @return ProduitResource|JsonResponse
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
     * Crée un nouveau produit après validation.
     *
     * @param ProduitRequest $request
     * @return ProduitResource
     */
    public function store(ProduitRequest $request)
    {
        $produit = $this->service->create($request->validated());
        return new ProduitResource($produit);
    }

    /**
     * Met à jour un produit existant.
     *
     * @param ProduitRequest $request
     * @param Produit $produit
     * @return ProduitResource
     */
    public function update(ProduitRequest $request, Produit $produit)
    {
        $updated = $this->service->update($produit, $request->validated());
        return new ProduitResource($updated);
    }

    /**
     * Supprime un produit.
     *
     * @param Produit $produit
     * @return JsonResponse
     */
    public function destroy(Produit $produit)
    {
        $this->service->delete($produit);
        return response()->json(['message' => 'Produit supprimé avec succès']);
    }
}