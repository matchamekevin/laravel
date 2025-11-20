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

    protected $fillable = [
        'nom_pays',
        'code_pays',
        'devise_locale',
        'langue_principale',
    ];

    /** Relations */
    public function produits()
    {
        return $this->hasMany(Produit::class, 'id_pays');
    }

    public function formations()
    {
        return $this->hasMany(Formation::class, 'id_pays');
    }
}
