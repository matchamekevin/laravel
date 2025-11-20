<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Formation
 * Représente une formation proposée sur la plateforme.
 */
class Formation extends Model
{
    use HasFactory;

    protected $table = 'formations';
    protected $primaryKey = 'id_formation';

    protected $fillable = [
        'titre',
        'description',
        'duree',
        'prix',
        'categorie',
        'date_debut',
        'places_disponibles',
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

    public function factures()
    {
        return $this->hasMany(Facture::class, 'id_formation');
    }
}
