<?php

namespace App\Http\Controllers;

use App\Models\Formation;
use Illuminate\Http\Request;

class FormationController extends Controller
{
    /** Liste toutes les formations */
    public function index()
    {
        $formations = Formation::with(['pays', 'images', 'commentaires'])->get();

        // Transformer les URLs des images
        $formations->map(function ($formation) {
            $formation->images->map(function ($img) {
                $img->url = asset($img->url);
                return $img;
            });
            return $formation;
        });

        return response()->json($formations, 200);
    }

    /** Crée une nouvelle formation */
    public function store(Request $request)
    {
        $data = $request->validate([
            'titre' => 'required|string|max:255',
            'description' => 'required|string',
            'duree' => 'required|integer',
            'prix' => 'required|numeric',
            'categorie' => 'required|string|in:particulier,etudiant,entreprise',
            'date_debut' => 'required|date',
            'places_disponibles' => 'required|integer|min:1',
            'id_pays' => 'required|exists:pays,id_pays',
        ]);

        $formation = Formation::create($data);

        return response()->json($formation->load(['pays', 'images', 'commentaires']), 201);
    }

    /** Affiche une formation précise par ID */
    public function show($id)
    {
        if (!is_numeric($id)) {
            return response()->json([
                'error' => 'L’identifiant doit être un nombre. Utilisez /formations/type/{categorie} pour filtrer par type.'
            ], 400);
        }

        $formation = Formation::with(['pays', 'images', 'commentaires'])->findOrFail((int)$id);

        // Transformer les URLs des images
        $formation->images->map(function ($img) {
            $img->url = asset($img->url);
            return $img;
        });

        return response()->json($formation, 200);
    }

    /** Met à jour une formation */
    public function update(Request $request, $id)
    {
        $formation = Formation::findOrFail($id);

        $data = $request->validate([
            'titre' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'duree' => 'sometimes|integer',
            'prix' => 'sometimes|numeric',
            'categorie' => 'sometimes|string|in:particulier,etudiant,entreprise',
            'date_debut' => 'sometimes|date',
            'places_disponibles' => 'sometimes|integer|min:1',
            'id_pays' => 'sometimes|exists:pays,id_pays',
        ]);

        $formation->update($data);

        return response()->json($formation->load(['pays', 'images', 'commentaires']), 200);
    }

    /** Supprime une formation */
    public function destroy($id)
    {
        Formation::findOrFail($id)->delete();
        return response()->json(['message' => 'Formation supprimée avec succès'], 200);
    }

    /** Filtrer par type (particulier, étudiant, entreprise) */
    public function getByType($type)
    {
        $formations = Formation::with(['pays', 'images', 'commentaires'])
            ->where('categorie', $type)
            ->get();

        // Transformer les URLs des images
        $formations->map(function ($formation) {
            $formation->images->map(function ($img) {
                $img->url = asset($img->url);
                return $img;
            });
            return $formation;
        });

        return response()->json($formations, 200);
    }

    /** Inscrire un utilisateur à une formation */
    public function registerUser(Request $request, $id)
    {
        $formation = Formation::findOrFail($id);

        $data = $request->validate([
            'id_utilisateur' => 'required|exists:utilisateurs,id_utilisateur',
        ]);

        $userId = $data['id_utilisateur'];

        if ($formation->users()->wherePivot('id_utilisateur', $userId)->exists()) {
            return response()->json(['message' => 'Déjà inscrit'], 200);
        }

        $formation->users()->attach($userId);

        return response()->json(['message' => 'Inscription réussie ✅'], 201);
    }

    /** Ajouter une image à une formation */
    public function addImage(Request $request, $id)
    {
        $formation = Formation::findOrFail($id);

        $data = $request->validate([
            'url' => 'required|string',
            'alt' => 'nullable|string',
        ]);

        $image = $formation->images()->create($data);

        // Transformer l’URL en chemin complet
        $image->url = asset($image->url);

        return response()->json($image, 201);
    }

    /** Ajouter un commentaire à une formation */
    public function addCommentaire(Request $request, $id)
    {
        $formation = Formation::findOrFail($id);

        $data = $request->validate([
            'contenu' => 'required|string',
            'user_id' => 'required|exists:users,id',
        ]);

        $commentaire = $formation->commentaires()->create($data);

        return response()->json($commentaire, 201);
    }

    /** Créer une formation avec image et commentaire en une seule requête */
    public function storeWithRelations(Request $request)
    {
        $data = $request->validate([
            'titre' => 'required|string|max:255',
            'description' => 'required|string',
            'duree' => 'required|integer',
            'prix' => 'required|numeric',
            'categorie' => 'required|string|in:particulier,etudiant,entreprise',
            'date_debut' => 'required|date',
            'places_disponibles' => 'required|integer|min:1',
            'id_pays' => 'required|exists:pays,id_pays',
            'image.url' => 'nullable|string',
            'image.alt' => 'nullable|string',
            'commentaire.contenu' => 'nullable|string',
            'commentaire.user_id' => 'nullable|exists:users,id',
        ]);

        $formation = Formation::create($data);

        if (!empty($data['image']['url'])) {
            $image = $formation->images()->create($data['image']);
            $image->url = asset($image->url);
        }

        if (!empty($data['commentaire']['contenu'])) {
            $formation->commentaires()->create($data['commentaire']);
        }

        return response()->json($formation->load(['pays', 'images', 'commentaires']), 201);
    }
}
