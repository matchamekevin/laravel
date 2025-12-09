<?php

use Illuminate\Support\Facades\Route;

// Toutes les routes frontend passent par React (SAUF /api)
Route::get('/{any}', function () {
    return view('app'); // ← ta vue React avec <div id="react-root">
})->where('any', '^(?!api).*$');  // ← REGEX pour exclure /api