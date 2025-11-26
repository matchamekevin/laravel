<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Class Produit
 * Représente un produit qui peut recevoir des commentaires.
 */
class Produit extends Model
{
    use HasFactory, SoftDeletes;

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

    protected $casts = [
        'date_creation' => 'datetime',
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

    /**
     * Forcer la valeur utilisée dans commentable_type.
     * ⚠️ Cela évite que Laravel envoie "App\Models\Produit"
     * et garantit que la base reçoit "PRODUIT".
     */
    public function getMorphClass()
    {
        return 'PRODUIT';
    }
}