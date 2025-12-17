<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Database\Eloquent\Relations\Relation;
use App\Models\Produit;
use App\Models\Formation;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    

    public function boot(): void
    {
        Relation::morphMap([
            'PRODUIT' => \App\Models\Produit::class,
            // ajoute les autres si besoin
            'FORMATION' => \App\Models\Formation::class,
            'BLOG'      => \App\Models\Blog::class,
            
        ]);
    }
}