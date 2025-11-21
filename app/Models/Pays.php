<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Pays
 * Représente un pays enregistré sur la plateforme ISD Afrik.
 * Chaque pays peut avoir plusieurs produits et formations.
 */
class Pays extends Model
{
    use HasFactory;

    protected $table = 'pays';
    protected $primaryKey = 'id_pays';
    public $timestamps = true; // ✅ cohérent avec ta migration (timestamps activés)

    protected $fillable = [
        'nom_pays',
        'code_pays',
        'devise_locale',
        'langue_principale',
    ];

    /** Relations */

    // Un pays peut avoir plusieurs produits
    public function produits()
    {
        return $this->hasMany(Produit::class, 'id_pays', 'id_pays'); // ✅ clé étrangère et locale précisés
    }

    // Un pays peut avoir plusieurs formations
    public function formations()
    {
        return $this->hasMany(Formation::class, 'id_pays', 'id_pays'); // ✅ cohérence avec migration formations
    }
}