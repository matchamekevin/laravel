<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Utilisateur;
use Illuminate\Http\Request;
use App\Services\AuthService;
use Illuminate\Validation\Rule;

class UtilisateurController extends Controller
{
    protected AuthService $auth;

    /**
     * Injection du service d'authentification.
     */
    public function __construct(AuthService $auth)
    {
        $this->auth = $auth;
    }

    /**
     * 📝 Inscription d’un utilisateur (public).
     * Valide les champs et empêche les doublons même en cas de soft delete.
     */
    public function register(Request $request)
    {
        try {
            $validated = $request->validate([
                'nom' => 'required|string',
                'prenom' => 'required|string',
                'email' => [
                    'required',
                    'email',
                    Rule::unique('utilisateurs', 'email')->whereNull('deleted_at')
                ],
                'telephone' => 'required|string',
                'mot_de_passe' => 'required|string|min:6',
                'role' => 'required|in:admin,client',
                'is_admin' => 'boolean'
            ], [
                'email.unique' => "Cet email est déjà utilisé par un autre compte actif."
            ]);

            $user = $this->auth->register($validated);

            return response()->json(['message' => 'Inscription réussie', 'user' => $user], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Erreur lors de l’inscription',
                'errors' => $e->errors()
            ], 422);
        } catch (\Illuminate\Database\QueryException $e) {
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'Erreur lors de l’inscription',
                    'error' => 'Cet email est déjà utilisé dans la base de données.'
                ], 409);
            }
            throw $e;
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur inattendue lors de l’inscription',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🔐 Connexion d’un utilisateur (public).
     * Retourne le token ou déclenche la vérification 2FA.
     */
    public function login(Request $request)
    {
        try {
            $credentials = $request->validate([
                'email' => 'required|email',
                'mot_de_passe' => 'required|string'
            ]);

            $result = $this->auth->login($credentials);

            if (!$result) {
                return response()->json(['message' => 'Identifiants invalides'], 401);
            }

            if (isset($result['2fa_required'])) {
                return response()->json([
                    'message' => 'Code 2FA requis',
                    'user_id' => $result['user_id']
                ], 202);
            }

            return response()->json([
                'message' => 'Connexion réussie',
                'user' => $result['user'],
                'role' => $result['user']->role,
                'token' => $result['token']
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $e->errors()
            ], 422);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur serveur',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🔐 Vérification du code de double authentification (2FA).
     * Active le compte et retourne le token si le code est valide.
     */
    public function verify2FA(Request $request)
    {
        try {
            $data = $request->validate([
                'user_id' => 'required|integer|exists:utilisateurs,id_utilisateur',
                'code' => 'required|string|size:6'
            ]);

            $user = Utilisateur::find($data['user_id']);
            $result = $this->auth->verifyTwoFactorCode($user, $data['code']);

            if (!$result) {
                return response()->json(['message' => 'Code invalide ou expiré'], 403);
            }

            return response()->json([
                'message' => '2FA validé',
                'user' => $result['user'],
                'role' => $result['user']->role,
                'token' => $result['token']
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors de la vérification 2FA',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🔐 Déconnexion de l’utilisateur connecté.
     * Révoque le token actif.
     */
    public function logout()
    {
        try {
            $this->auth->logout();
            return response()->json(['message' => 'Déconnexion réussie']);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors de la déconnexion',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
    
 * 👤 Récupération du profil de l’utilisateur connecté.
 */
public function profile(Request $request)
{
    try {
        $user = $request->user();

        // ✅ Charge les relations si elles existent
        $user->load(['formations', 'produits', 'commandes']);

        return response()->json([
            'id_utilisateur' => $user->id_utilisateur,
            'nom'            => $user->nom,
            'prenom'         => $user->prenom,
            'email'          => $user->email,
            'telephone'      => $user->telephone,
            'role'           => $user->role,
            'created_at'     => $user->created_at,
            'formations'     => $user->formations ?? [],
            'produits'       => $user->produits ?? [],
            'commandes'      => $user->commandes ?? [],
        ]);
    } catch (\Throwable $e) {
        return response()->json([
            'message' => 'Erreur lors de la récupération du profil',
            'error'   => $e->getMessage()
        ], 500);
    }
}

    /**
     * 🛠️ Mise à jour du profil utilisateur connecté.
     * Vérifie l’unicité de l’email même en cas de soft delete.
     */
    public function updateProfile(Request $request)
    {
        try {
            $validated = $request->validate([
                'nom' => 'nullable|string',
                'prenom' => 'nullable|string',
                'telephone' => 'nullable|string',
                'email' => [
                    'nullable',
                    'email',
                    Rule::unique('utilisateurs', 'email')
                        ->ignore(auth()->id(), 'id_utilisateur')
                        ->whereNull('deleted_at')
                ]
            ]);

            $user = auth()->user();
            $user->update($validated);

            return response()->json([
                'message' => 'Profil mis à jour',
                'utilisateur' => $user
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors de la mise à jour du profil',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🔐 Changement du mot de passe de l’utilisateur connecté.
     * Vérifie l’ancien mot de passe avant mise à jour.
     */
    public function changePassword(Request $request)
    {
        try {
            $data = $request->validate([
                'old' => 'required|string',
                'new' => 'required|string|min:6'
            ]);

            $user = auth()->user();

            if (!\Hash::check($data['old'], $user->mot_de_passe)) {
                return response()->json(['message' => 'Ancien mot de passe incorrect'], 403);
            }

            $user->mot_de_passe = bcrypt($data['new']);
            $user->save();

            return response()->json(['message' => 'Mot de passe changé avec succès']);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors du changement de mot de passe',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🛠️ Liste des utilisateurs actifs (admin uniquement).
     * Exclut les comptes soft-deleted.
     */
    public function index()
    {
        try {
            $utilisateurs = Utilisateur::whereNull('deleted_at')->get();
            return response()->json($utilisateurs);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors de la récupération des utilisateurs',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🛠️ Affichage d’un utilisateur spécifique (admin uniquement).
     */
    public function show($id)
    {
        try {
            $user = Utilisateur::findOrFail($id);
            return response()->json($user);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Utilisateur introuvable',
                'error' => $e->getMessage()
            ], 404);
        }
    }

        /**
     * 🛠️ Mise à jour d’un utilisateur (admin uniquement).
     * Vérifie l’unicité de l’email même en cas de soft delete.
     */
    public function update(Request $request, $id)
    {
        try {
            $validated = $request->validate([
                'nom' => 'nullable|string',
                'prenom' => 'nullable|string',
                'email' => [
                    'nullable',
                    'email',
                    Rule::unique('utilisateurs', 'email')
                        ->ignore($id, 'id_utilisateur')
                        ->whereNull('deleted_at')
                ],
                'telephone' => 'nullable|string',
                'role' => 'nullable|in:admin,client'
            ]);

            $user = Utilisateur::findOrFail($id);
            $user->update($validated);

            return response()->json([
                'message' => 'Utilisateur mis à jour',
                'utilisateur' => $user
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors de la mise à jour',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🗑️ Suppression logique d’un utilisateur (admin uniquement).
     * Le compte est marqué comme supprimé mais reste en base (soft delete).
     */
    public function destroy($id)
    {
        try {
            $user = Utilisateur::findOrFail($id);
            $user->delete();

            return response()->json(['message' => 'Utilisateur supprimé avec succès']);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors de la suppression',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * 🗑️ Suppression logique de son propre compte (client uniquement).
     * Le compte est désactivé mais conservé dans la base.
     */
    public function deleteSelf()
    {
        try {
            $user = auth()->user();
            $user->delete();

            return response()->json(['message' => 'Compte supprimé avec succès']);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Erreur lors de la suppression du compte',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    /**
 * ♻️ Restauration d’un utilisateur supprimé (admin uniquement).
 * Permet de réactiver un compte soft-deleted.
 */
public function restore($id)
{
    try {
        $user = Utilisateur::withTrashed()->findOrFail($id);

        if (!$user->trashed()) {
            return response()->json(['message' => 'Ce compte est déjà actif.'], 400);
        }

        $user->restore();

        return response()->json(['message' => 'Utilisateur restauré avec succès', 'utilisateur' => $user]);
    } catch (\Throwable $e) {
        return response()->json([
            'message' => 'Erreur lors de la restauration',
            'error' => $e->getMessage()
        ], 500);
    }
}
}