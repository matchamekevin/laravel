<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ResetPasswordController;

// Toutes les routes frontend passent par React (SAUF /api)
Route::get('/{any}', function () {
    return view('app'); // ← ta vue React avec <div id="react-root">
})->where('any', '^(?!api).*$');  // ← REGEX pour exclure /api




Route::get('/reset-password/{token}', [ResetPasswordController::class, 'showResetForm'])
    ->name('password.reset');