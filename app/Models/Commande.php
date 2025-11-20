<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Commande
 * Représente une commande passée par un utilisateur.
 *
 * @property int $id_commande
 * @property string $numero_commande
 * @property \DateTime $date_commande
 * @property string $statut
 * @property float $montant_total
 * @property float|null $montant_commission
 * @property \DateTime|null $date_livraison
 * @property int $id_utilisateur
 */
class Commande extends Model
{
    use HasFactory;

    protected $table = 'commandes';
    protected $primaryKey = 'id_commande';

    protected $fillable = [
        'numero_commande',
        'date_commande',
        'statut',
        'montant_total',
        'montant_commission',
        'date_livraison',
        'id_utilisateur',
    ];

    /** Relations */

    // Une commande appartient à un utilisateur
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'id_utilisateur');
    }

    // Une commande contient plusieurs lignes de commande
    public function lignesCommande()
    {
        return $this->hasMany(LigneCommande::class, 'id_commande');
    }

    // Une commande a un paiement
    public function paiement()
    {
        return $this->hasOne(Paiement::class, 'id_commande');
    }

    // Une commande peut avoir une facture
    public function facture()
    {
        return $this->hasOne(Facture::class, 'id_commande');
    }

    // Une commande peut avoir une livraison
    public function livraison()
    {
        return $this->hasOne(Livraison::class, 'id_commande');
    }
}
