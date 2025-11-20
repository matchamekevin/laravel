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
    public $timestamps = false;

    protected $fillable = [
        'contenu',
        'note',
        'date',
        'commentable_type',
        'commentable_id',
        'id_utilisateur',
    ];

    /** Relations */
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'id_utilisateur');
    }

    public function commentable()
    {
        return $this->morphTo();
    }
}
