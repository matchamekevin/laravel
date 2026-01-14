<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Database\Eloquent\Relations\Relation;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Relation::enforceMorphMap([
            'Produit'   => \App\Models\Produit::class,
            'Formation' => \App\Models\Formation::class,
            'Blog'      => \App\Models\Blog::class,
        ]);
    }
}