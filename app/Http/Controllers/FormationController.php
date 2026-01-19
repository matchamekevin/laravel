<?php

namespace App\Http\Controllers;

use App\Models\Formation;
use App\Models\Image;
use Illuminate\Http\Request;
use App\Models\Paiement;
use Illuminate\Support\Str;

class FormationController extends Controller
{
    /** Liste toutes les formations */
    public function index()
    {
        $formations = Formation::with(['pays'])->get();

        // Charger les images manuellement
        foreach ($formations as $formation) {
            $images = Image::where('imageable_id', $formation->id_formation)
                ->where('imageable_type', 'Formation')
                ->get();
            
            foreach ($images as $img) {
                $img->url = asset($img->url);
            }
            
            $formation->images = $images;
        }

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

        return response()->json($formation->load(['pays']), 201);
    }

    /** Affiche une formation précise par ID */
    public function show($id)
    {
        if (!is_numeric($id)) {
            return response()->json([
                'error' => 'L\'identifiant doit être un nombre. Utilisez /formations/type/{categorie} pour filtrer par type.'
            ], 400);
        }

        $formation = Formation::with(['pays'])->findOrFail((int)$id);

        // Charger les images manuellement
        $images = Image::where('imageable_id', $formation->id_formation)
            ->where('imageable_type', 'Formation')
            ->get();
        
        foreach ($images as $img) {
            $img->url = asset($img->url);
        }
        
        $formation->images = $images;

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

        return response()->json($formation->load(['pays']), 200);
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
        $formations = Formation::with(['pays'])
            ->where('categorie', $type)
            ->get();

        // Charger les images manuellement pour chaque formation
        foreach ($formations as $formation) {
            $images = Image::where('imageable_id', $formation->id_formation)
                ->where('imageable_type', 'Formation')
                ->get();
            
            foreach ($images as $img) {
                $img->url = asset($img->url);
            }
            
            $formation->images = $images;
        }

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
    
        if ($formation->users()->wherePivot('id_utilisateur', $userId)->exists()) {
            $paiement = Paiement::where('id_formation', $formation->id_formation)
                ->where('id_utilisateur', $userId)
                ->latest()
                ->first();
    
            return response()->json([
                'message'  => 'Déjà inscrit',
                'paiement' => $paiement
            ], 200);
        }
    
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
    
        $paiement = Paiement::create([
            'reference_transaction' => Str::uuid(),
            'moyen_paiement'        => 'simulation',
            'statut_paiement'       => 'en_attente',
            'montant'               => $formation->prix,
            'date_paiement'         => now(),
            'id_formation'          => $formation->id_formation,
            'id_utilisateur'        => $userId,
        ]);
    
        return response()->json([
            'message' => 'Inscription réussie',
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
            Image::create([
                'url' => $request->input('image.url'),
                'path' => $request->input('image.url'),
                'alt' => $request->input('image.alt'),
                'imageable_type' => 'Formation',
                'imageable_id' => $formation->id_formation
            ]);
        }

        return response()->json($formation->load(['pays']), 201);
    }
}