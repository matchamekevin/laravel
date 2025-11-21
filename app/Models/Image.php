<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Image
 * Représente une image liée à un produit, une formation ou un blog.
 */
class Image extends Model
{
    use HasFactory;

    protected $table = 'images';
    protected $primaryKey = 'id_image';
    public $timestamps = false; // ✅ cohérent si ta migration n’a pas de created_at/updated_at

    protected $fillable = [
        'url',             // URL publique ou chemin de l’image
        'path',            // ✅ utile si tu stockes le chemin physique
        'alt',             // ✅ texte alternatif pour l’accessibilité
        'imageable_type',  // Type du modèle lié (Produit, Formation, Blog)
        'imageable_id',    // ID du modèle lié
    ];

    /** Relation polymorphique */
    public function imageable()
    {
        return $this->morphTo();
    }
}