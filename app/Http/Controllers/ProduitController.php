<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use App\Http\Requests\ProduitRequest;
use App\Http\Resources\ProduitResource;
use App\Services\ProduitService;

/**
 * Contrôleur REST pour la gestion des produits.
 * Gère les opérations CRUD via l'API.
 */
class ProduitController extends Controller
{
    protected $service;

    /**
     * Injection du service métier ProduitService.
     */
    public function __construct(ProduitService $service)
    {
        $this->service = $service;
    }

    /**
     * Liste tous les produits actifs avec relations.
     */
    public function index()
    {
        return ProduitResource::collection($this->service->getCatalogue());
    }

    /**
     * Affiche un produit spécifique avec ses relations.
     */
    public function show($id)
    {
        return new ProduitResource($this->service->getById($id));
    }

    /**
     * Crée un nouveau produit après validation.
     */
    public function store(ProduitRequest $request)
    {
        $produit = $this->service->create($request->validated());
        return new ProduitResource($produit);
    }

    /**
     * Met à jour un produit existant.
     */
    public function update(ProduitRequest $request, Produit $produit)
    {
        $updated = $this->service->update($produit, $request->validated());
        return new ProduitResource($updated);
    }

    /**
     * Supprime un produit.
     */
    public function destroy(Produit $produit)
    {
        $this->service->delete($produit);
        return response()->json(['message' => 'Produit supprimé']);
    }
}