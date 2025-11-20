<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
/**
 * Modèle Produit
 * Représente un produit commercialisé sur la plateforme.
 */
class Produit extends Model
{
    use HasFactory;

    protected $table = 'produits'; // Table associée
    protected $primaryKey = 'id_produit'; // Clé primaire personnalisée

    // Champs autorisés à l'insertion/mise à jour
    protected $fillable = [
        'titre', // Nom du produit
        'description', // Détails
        'prix', // Prix unitaire
        'statut', // Statut commercial
        'date_creation', // Date d'enregistrement
        'id_pays', // Référence au pays
    ];

    /** Relations */

    // Produit appartient à un pays
    public function pays()
    {
        return $this->belongsTo(Pays::class, 'id_pays');
    }

    // Produit peut avoir plusieurs images
    public function images()
    {
        return $this->morphMany(Image::class, 'imageable');
    }

    // Produit peut avoir plusieurs commentaires
    public function commentaires()
    {
        return $this->morphMany(Commentaire::class, 'commentable');
    }

    // Produit peut apparaître dans plusieurs lignes de commande
    public function lignesCommande()
    {
        return $this->hasMany(LigneCommande::class, 'id_produit');
    }
}