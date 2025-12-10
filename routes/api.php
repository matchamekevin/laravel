<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\UtilisateurController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\ProduitController;
use App\Http\Controllers\CommandeController;
use App\Http\Controllers\FormationController;
use App\Http\Controllers\PaysController;
use App\Http\Controllers\ImageController;
use App\Http\Controllers\CommentaireController;


// 🏠 Routes de test
Route::get('/test', fn() => response()->json(['message' => 'API OK']));
Route::get('/ping', fn() => response()->json(['message' => 'API OK']));

// ======================================================
// 🔓 ROUTES PUBLIQUES (sans authentification)
// ======================================================
Route::prefix('auth')->group(function () {
    Route::post('/register', [UtilisateurController::class, 'register']);   // Inscription
    Route::post('/login', [UtilisateurController::class, 'login']);         // Connexion
    Route::post('/verify-2fa', [UtilisateurController::class, 'verify2FA']); // Vérification 2FA
});

// ======================================================
// 🔐 ROUTES PROTÉGÉES (auth via Sanctum)
// ======================================================
Route::middleware('auth:sanctum')->prefix('auth')->group(function () {
    Route::post('/logout', [UtilisateurController::class, 'logout']);       // Déconnexion
    Route::get('/profile', [UtilisateurController::class, 'profile']);      // Voir son profil
    Route::put('/update-profile', [UtilisateurController::class, 'updateProfile']); // Modifier son profil
    Route::post('/change-password', [UtilisateurController::class, 'changePassword']); // Changer mot de passe
    Route::delete('/delete-account', [UtilisateurController::class, 'deleteSelf']);   // Supprimer son propre compte
});



Route::prefix('auth')->group(function () {
    Route::post('/forgot-password', [ForgotPasswordController::class, 'sendResetLink']);
    Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);
});


// ======================================================
// 🔐 ROUTES ADMIN (gestion des utilisateurs)
// ======================================================
Route::middleware(['auth:sanctum', 'isAdmin'])->prefix('utilisateurs')->group(function () {
    Route::get('/', [UtilisateurController::class, 'index']);               // Liste des utilisateurs
    Route::get('/{id}', [UtilisateurController::class, 'show']);            // Voir un utilisateur
    Route::put('/{id}', [UtilisateurController::class, 'update']);          // Modifier un utilisateur
    Route::patch('/{id}/restore', [UtilisateurController::class, 'restore']); // Restaurer un utilisateur supprimé
    Route::delete('/{id}', [UtilisateurController::class, 'destroy']);      // Supprimer un utilisateur
});

// ======================================================
// 🔐 ROUTES CLIENT (accès client uniquement)
// ======================================================
Route::middleware(['auth:sanctum', 'isClient'])->prefix('client')->group(function () {
    Route::get('/dashboard', fn() => response()->json(['message' => 'Bienvenue client'])); // Accueil client
    Route::get('/mes-commandes', [CommandeController::class, 'mesCommandes']);             // Voir ses commandes
    Route::get('/mes-inscriptions', [FormationController::class, 'mesInscriptions']);      // Voir ses formations
});

// ======================================================
// 🛠️ DEBUG (à supprimer en production)
// ======================================================
Route::get('/debug/2fa/{id}', function ($id) {
    $user = \App\Models\Utilisateur::find($id);
    return response()->json([
        'code'       => $user?->two_factor_code,
        'expires_at' => $user?->two_factor_expires_at,
    ]);
});

// ======================================================
// 📦 ROUTES PRODUITS (CRUD complet)
// ======================================================
Route::apiResource('products', ProduitController::class);
Route::put('/products/{id}/restore', [ProduitController::class, 'restore']);



// Route pour la gestion des pays
Route::apiResource('pays', PaysController::class);






/**
 * Routes API pour le module Image.
 */
Route::prefix('images')->group(function () {
    Route::get('/', [ImageController::class, 'index']);
    Route::post('/', [ImageController::class, 'store']);
    Route::get('/{id}', [ImageController::class, 'show']);
    Route::put('/{id}', [ImageController::class, 'update']);
    Route::delete('/{id}', [ImageController::class, 'destroy']);
    Route::patch('/{id}/restore', [ImageController::class, 'restore']);
    Route::delete('/{id}/force', [ImageController::class, 'forceDelete']);
});




/**
 * Routes API pour le module Commentaire.
 */

Route::prefix('commentaires')->group(function () {
    Route::get('/', [CommentaireController::class, 'index']);
    Route::post('/', [CommentaireController::class, 'store']);
    Route::get('/{id}', [CommentaireController::class, 'show']);
    Route::put('/{id}', [CommentaireController::class, 'update']);
    Route::delete('/{id}', [CommentaireController::class, 'destroy']);
    Route::patch('/{id}/restore', [CommentaireController::class, 'restore']);
    Route::delete('/{id}/force', [CommentaireController::class, 'forceDelete']);
});

Route::post('/auth/update-avatar', [UtilisateurController::class, 'updateAvatar'])
    ->middleware('auth:sanctum');
