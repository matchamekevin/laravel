<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Paiement
 * Représente un paiement lié à une commande.
 *
 * @property int $id_paiement
 * @property string $reference_transaction
 * @property string $moyen_paiement
 * @property string $statut_paiement
 * @property float $montant
 * @property \DateTime $date_paiement
 * @property int $id_commande
 */
class Paiement extends Model
{
    use HasFactory;

    protected $table = 'paiements';
    protected $primaryKey = 'id_paiement';

    protected $fillable = [
        'reference_transaction',
        'moyen_paiement',
        'statut_paiement',
        'montant',
        'date_paiement',
        'id_commande',
    ];

    /** Relations */

    // Un paiement appartient à une commande
    public function commande()
    {
        return $this->belongsTo(Commande::class, 'id_commande');
    }

    // Un paiement peut être lié à une facture
    public function facture()
    {
        return $this->hasOne(Facture::class, 'id_paiement');
    }
}
