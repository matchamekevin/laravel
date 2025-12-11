<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use App\Http\Middleware\IsClient;
use App\Http\Middleware\IsAdmin;
use App\Http\Middleware\IsSuperAdmin; // ✅ Ajout du middleware SuperAdmin

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        api: __DIR__.'/../routes/api.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // ✅ Définition des alias pour tes middlewares custom
        $middleware->alias([
            'isClient' => IsClient::class,
            'isAdmin' => IsAdmin::class,
            'isSuperAdmin' => IsSuperAdmin::class, // ✅ Alias ajouté
        ]);

        // ✅ Middlewares globaux pour l’API
        $middleware->api([
            \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
            \Illuminate\Http\Middleware\HandleCors::class, // ✅ CORS activé
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Tu peux gérer ici tes exceptions globales (logs, format JSON, etc.)
    })
    ->create();