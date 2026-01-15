<?php

namespace App\Http\Controllers;

use App\Models\Formation;
use Illuminate\Http\Request;
use App\Models\Paiement;
use Illuminate\Support\Str;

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
            'id_utilisateur'       => 'required|exists:utilisateurs,id_utilisateur',
            'responsable_nom'      => 'required|string|max:255',
            'responsable_prenom'   => 'required|string|max:255',
            'civilite'             => 'nullable|string|in:Monsieur,Madame,Mademoiselle',
            'fonction'             => 'nullable|string|max:255',
            'email'                => 'required|email',
            'telephone'            => 'nullable|string|max:50',
            'mobile'               => 'nullable|string|max:50',
            'societe'              => 'nullable|string|max:255',
            'adresse_societe'      => 'nullable|string|max:255',
            'participants'         => 'required|array|min:1',
            'participants.*.nom'   => 'required|string|max:255',
            'participants.*.prenom'=> 'required|string|max:255',
            'participants.*.fonction' => 'nullable|string|max:255',
            'participants.*.contact'  => 'nullable|string|max:100',
            'participants.*.prix'     => 'nullable|numeric',
            'facturation'          => 'required|string|in:participant,societe',
        ]);
    
        $userId = $data['id_utilisateur'];
    
        // ✅ Vérifier si déjà inscrit
        if ($formation->users()->wherePivot('id_utilisateur', $userId)->exists()) {
            // Récupérer le paiement existant
            $paiement = \App\Models\Paiement::where('id_formation', $formation->id_formation)
                ->where('id_utilisateur', $userId)
                ->latest()
                ->first();
    
            return response()->json([
                'message'  => 'Déjà inscrit',
                'paiement' => $paiement
            ], 200);
        }
    
        // ✅ Enregistrer l’inscription
        $formation->users()->attach($userId, [
            'responsable_nom'    => $data['responsable_nom'],
            'responsable_prenom' => $data['responsable_prenom'],
            'civilite'           => $data['civilite'] ?? null,
            'fonction'           => $data['fonction'] ?? null,
            'email'              => $data['email'],
            'telephone'          => $data['telephone'] ?? null,
            'mobile'             => $data['mobile'] ?? null,
            'societe'            => $data['societe'] ?? null,
            'adresse_societe'    => $data['adresse_societe'] ?? null,
            'facturation'        => $data['facturation'],
        ]);
    
        foreach ($data['participants'] as $participant) {
            $formation->participants()->create([
                'nom'      => $participant['nom'],
                'prenom'   => $participant['prenom'],
                'fonction' => $participant['fonction'] ?? null,
                'contact'  => $participant['contact'] ?? null,
                'prix'     => $participant['prix'] ?? null,
                'id_utilisateur' => $userId,
            ]);
        }
    
        // ✅ Créer un paiement simulé
        $paiement = \App\Models\Paiement::create([
            'reference_transaction' => \Illuminate\Support\Str::uuid(),
            'moyen_paiement'        => 'simulation',
            'statut_paiement'       => 'en_attente',
            'montant'               => $formation->prix,
            'date_paiement'         => now(),
            'id_formation'          => $formation->id_formation,
            'id_utilisateur'        => $userId,
        ]);
    
        return response()->json([
            'message' => 'Inscription réussie ✅',
            'paiement' => $paiement
        ], 201);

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
        $formationData = $request->validate([
            'titre' => 'required|string|max:255',
            'description' => 'required|string',
            'duree' => 'required|integer',
            'prix' => 'required|numeric',
            'categorie' => 'required|string|in:particulier,etudiant,entreprise',
            'date_debut' => 'required|date',
            'places_disponibles' => 'required|integer|min:1',
            'id_pays' => 'required|exists:pays,id_pays',
        ]);

        $formation = Formation::create($formationData);

        if ($request->filled('image.url')) {
            $image = $formation->images()->create($request->input('image'));
            $image->url = asset($image->url);
        }

        if ($request->filled('commentaire.contenu')) {
            $formation->commentaires()->create($request->input('commentaire'));
        }

        return response()->json($formation->load(['pays', 'images', 'commentaires']), 201);
    }
}