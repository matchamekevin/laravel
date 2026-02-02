<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Class Paiement
 * Représente un paiement lié à une commande ou une formation.
 */
class Paiement extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'paiements';
    protected $primaryKey = 'id_paiement';

    protected $fillable = [
        'reference_transaction',
        'moyen_paiement',
        'statut_paiement',
        'montant',
        'date_paiement',
        'id_commande',
        'id_utilisateur',
        'id_formation',
    ];

    protected $casts = [
        'date_paiement' => 'datetime',
        'montant'       => 'decimal:2',
    ];

    /** Relations */

    // Un paiement appartient à une commande (produit)
    public function commande()
    {
        return $this->belongsTo(Commande::class, 'id_commande', 'id_commande');
    }

    // Un paiement peut être lié à une formation
    public function formation()
    {
        return $this->belongsTo(Formation::class, 'id_formation', 'id_formation');
    }

    // Un paiement appartient à un utilisateur
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'id_utilisateur', 'id_utilisateur');
    }

    // Un paiement peut être lié à une facture
    public function facture()
    {
        return $this->hasOne(Facture::class, 'id_paiement', 'id_paiement');
    }
}