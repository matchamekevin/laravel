<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * Ici tu peux enregistrer des services ou bindings dans le conteneur
     * d’injection de dépendances.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * Ici tu peux exécuter du code au démarrage de l’application,
     * comme l’enregistrement de macros, events globaux, etc.
     */
    public function boot(): void
    {
        //
    }
}
