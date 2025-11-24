<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Modèle Produit
 * Représente un produit commercialisé sur la plateforme.
 */
class Produit extends Model
{
    use HasFactory, SoftDeletes; // ✅ active la suppression logique

    protected $table = 'produits';
    protected $primaryKey = 'id_produit';
    public $timestamps = true;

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
        return $this->belongsTo(Pays::class, 'id_pays', 'id_pays');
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
        return $this->hasMany(LigneCommande::class, 'id_produit', 'id_produit');
    }

    /** Suppression en cascade */
    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($produit) {
            if ($produit->isForceDeleting()) {
                $produit->images()->forceDelete();
                $produit->commentaires()->forceDelete();
                $produit->lignesCommande()->forceDelete();
            } else {
                $produit->images()->delete();
                $produit->commentaires()->delete();
                $produit->lignesCommande()->delete();
            }
        });
    }
}