<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ResetPasswordController;

// ✅ Route spécifique pour le reset de mot de passe
Route::get('/reset-password/{token}', [ResetPasswordController::class, 'showResetForm'])
    ->name('password.reset');

// ✅ Routes admin vers React admin (panel.blade.php)
Route::get('/admin/{any}', function () {
    return view('panel');
})->where('any', '.*');

// ✅ Routes client vers React client (app.blade.php), sauf /api et /admin
Route::get('/{any}', function () {
    return view('app');
})->where('any', '^(?!api|admin).*');

