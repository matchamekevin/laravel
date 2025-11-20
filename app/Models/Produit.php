<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Produit
 * Représente un produit disponible sur la plateforme.
 */
class Produit extends Model
{
    use HasFactory;

    protected $table = 'produits';
    protected $primaryKey = 'id_produit';

    protected $fillable = [
        'titre',
        'description',
        'prix',
        'statut',
        'date_creation',
        'id_pays',
    ];

    /** Relations */
    public function pays()
    {
        return $this->belongsTo(Pays::class, 'id_pays');
    }

    public function images()
    {
        return $this->morphMany(Image::class, 'imageable');
    }

    public function commentaires()
    {
        return $this->morphMany(Commentaire::class, 'commentable');
    }

    public function lignesCommande()
    {
        return $this->hasMany(LigneCommande::class, 'id_produit');
    }
}
