<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Commentaire
 * Représente un commentaire associé à un produit, une formation ou un blog.
 */
class Commentaire extends Model
{
    use HasFactory;

    protected $table = 'commentaires';
    protected $primaryKey = 'id_commentaire';
    public $timestamps = true; // ✅ cohérent avec ta migration (timestamps activés)

    protected $fillable = [
        'contenu',
        'note',
        'date',
        'commentable_type',
        'commentable_id',
        'id_utilisateur',
    ];

    /** Relations */

    // Relation avec l'utilisateur auteur du commentaire
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'id_utilisateur', 'id_utilisateur');
    }

    // Relation polymorphique : produit, formation ou blog
    public function commentable()
    {
        return $this->morphTo();
    }
}