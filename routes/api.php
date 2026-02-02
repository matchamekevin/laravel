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
use App\Http\Controllers\FactureController;
use App\Http\Controllers\NewsletterController;

use App\Http\Controllers\PaiementController;
use App\Http\Controllers\NotificationController;
// use App\Http\Controllers\AdminController; // ❌ Désactivé car Filament gère déjà /admin

// 🏠 Routes de test
Route::get('/test', fn() => response()->json(['message' => 'API OK']));
Route::get('/ping', fn() => response()->json(['message' => 'API OK']));

// ======================================================
// 🔓 ROUTES PUBLIQUES (sans authentification)
// ======================================================
Route::prefix('auth')->group(function () {
    Route::post('/register', [UtilisateurController::class, 'register']);
    Route::post('/login', [UtilisateurController::class, 'login']);
    Route::post('/verify-2fa', [UtilisateurController::class, 'verify2FA']);
    Route::post('/resend-2fa', [UtilisateurController::class, 'resend2FACode']); // ✅ AJOUTÉ

    Route::post('/forgot-password', [ForgotPasswordController::class, 'sendResetLink']);
    Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);
});

// ======================================================
// 🔐 ROUTES PROTÉGÉES (auth via Sanctum)
// ======================================================
Route::middleware('auth:sanctum')->prefix('auth')->group(function () {
    Route::post('/logout', [UtilisateurController::class, 'logout']);
    Route::get('/profile', [UtilisateurController::class, 'profile']);
    Route::put('/update-profile', [UtilisateurController::class, 'updateProfile']);
    Route::post('/change-password', [UtilisateurController::class, 'changePassword']);
    Route::delete('/delete-account', [UtilisateurController::class, 'deleteSelf']);
    Route::post('/update-avatar', [UtilisateurController::class, 'updateAvatar']);
});

// ======================================================
// 🛡️ ROUTES ADMIN (back-office)
// ======================================================
// ❌ Tout ce bloc est commenté car Filament gère déjà /admin
/*
Route::middleware(['auth:sanctum', 'isAdmin'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'index']);   // Dashboard stats
    Route::get('/logs', [AdminController::class, 'logs']);         // Logs
    Route::post('/create-admin', [AdminController::class, 'createAdmin']); // Création admin

    // Gestion des utilisateurs
    Route::get('/utilisateurs', [UtilisateurController::class, 'index']);
    Route::get('/utilisateurs/{id}', [UtilisateurController::class, 'show']);
    Route::put('/utilisateurs/{id}', [UtilisateurController::class, 'update']);
    Route::patch('/utilisateurs/{id}/restore', [UtilisateurController::class, 'restore']);
    Route::delete('/utilisateurs/{id}', [UtilisateurController::class, 'destroy']);

    // Gestion des pays
    Route::apiResource('/pays', PaysController::class);

    // Gestion des produits
    Route::apiResource('/products', ProduitController::class);
    Route::put('/products/{id}/restore', [ProduitController::class, 'restore']);
});
*/

// ======================================================
// 👤 ROUTES CLIENT
// ======================================================
Route::middleware(['auth:sanctum', 'isClient'])->prefix('client')->group(function () {
    Route::get('/dashboard', fn() => response()->json(['message' => 'Bienvenue client']));
    Route::get('/mes-commandes', [CommandeController::class, 'mesCommandes']);
    Route::get('/mes-inscriptions', [FormationController::class, 'mesInscriptions']);
});

// ======================================================
// 📦 MODULES SUPPLÉMENTAIRES
// ======================================================

// Images
Route::prefix('images')->group(function () {
    Route::get('/', [ImageController::class, 'index']);
    Route::post('/', [ImageController::class, 'store']);
    Route::get('/{id}', [ImageController::class, 'show']);
    Route::put('/{id}', [ImageController::class, 'update']);
    Route::delete('/{id}', [ImageController::class, 'destroy']);
    Route::patch('/{id}/restore', [ImageController::class, 'restore']);
    Route::delete('/{id}/force', [ImageController::class, 'forceDelete']);
});

// Commentaires
Route::prefix('commentaires')->group(function () {
    Route::get('/', [CommentaireController::class, 'index']);
    Route::post('/', [CommentaireController::class, 'store']);
    Route::get('/{id}', [CommentaireController::class, 'show']);
    Route::put('/{id}', [CommentaireController::class, 'update']);
    Route::delete('/{id}', [CommentaireController::class, 'destroy']);
    Route::patch('/{id}/restore', [CommentaireController::class, 'restore']);
    Route::delete('/{id}/force', [CommentaireController::class, 'forceDelete']);
});

// ======================================================
// 🛠️ DEBUG (à supprimer en production)
// ======================================================
//Route::get('/debug/2fa/{id}', function ($id) {
 //   $user = \App\Models\Utilisateur::find($id);
  //  return response()->json([
      //  'code'       => $user?->two_factor_code,
        //'expires_at' => $user?->two_factor_expires_at,
    //]);
//});

// ======================================================
// 🦸 SUPER ADMIN
// ======================================================
// ❌ Commenté aussi car doublon avec Filament
/*
Route::middleware(['auth:sanctum', 'isSuperAdmin'])->prefix('super-admin')->group(function () {
    Route::get('/dashboard', fn() => response()->json(['message' => 'Bienvenue Super Admin']));
    Route::get('/logs', [AdminController::class, 'logs']);
    Route::post('/create-admin', [AdminController::class, 'createAdmin']);
});
*/

//Route::post('/auth/verify', [UtilisateurController::class, 'verify']);

// ======================================================
// 📚 FORMATIONS
// ======================================================

// Routes spécifiques AVANT apiResource
Route::get('formations/type/{type}', [FormationController::class, 'getByType']);
Route::post('formations/full', [FormationController::class, 'storeWithRelations']);
Route::post('formations/{id}/register', [FormationController::class, 'registerUser']);
Route::post('formations/{id}/images', [FormationController::class, 'addImage']);
Route::post('formations/{id}/commentaires', [FormationController::class, 'addCommentaire']);

// apiResource EN DERNIER (crée les routes CRUD standard)
Route::apiResource('formations', FormationController::class);



// Paiement formation (protégé par auth)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/formations/{id}/paiement', [PaiementController::class, 'payFormation'])
        ->name('paiement.formation');

    Route::get('/paiement/{id}/facture', [PaiementController::class, 'facture'])
        ->name('paiement.facture');

    // ======================================================
    // 💳 TEST PAIEMENT FedaPay (sandbox)
    // ======================================================
    Route::post('/paiement/test', [PaiementController::class, 'testPaiement'])
        ->name('paiement.test');
});

// ✅ Callback FedaPay (PUBLIC, pas de middleware)
Route::post('/paiement/callback', [PaiementController::class, 'callback'])
    ->name('paiement.callback');

Route::post('/paiement/{idPaiement}/init', [FormationController::class, 'initPaiement'])->name('paiement.init');



Route::middleware('auth:sanctum')->group(function () {
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/unread', [NotificationController::class, 'unread']);
    Route::post('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllAsRead']);
});


// route pour le newlestter

Route::post('/newsletter', [NewsletterController::class, 'store']);      // Ajouter un abonné
Route::get('/newsletter', [NewsletterController::class, 'index']);       // Lister tous les abonnés
Route::get('/newsletter/{id}', [NewsletterController::class, 'show']);   // Voir un abonné précis
Route::put('/newsletter/{id}', [NewsletterController::class, 'update']); // Mettre à jour un abonné
Route::delete('/newsletter/{id}', [NewsletterController::class, 'destroy']); // Supprimer un abonné

