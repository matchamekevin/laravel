<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Facture
 * Représente une facture liée à une commande, un paiement ou une formation.
 */
class Facture extends Model
{
    use HasFactory;

    protected $table = 'factures';
    protected $primaryKey = 'id_facture';

    protected $fillable = [
        'numero_facture',
        'date_facture',
        'montant',
        'id_commande',
        'id_paiement',
        'id_formation',
    ];

    /** Relations */

    // Une facture peut concerner une commande
    public function commande()
    {
        return $this->belongsTo(Commande::class, 'id_commande');
    }

    // Une facture peut concerner un paiement
    public function paiement()
    {
        return $this->belongsTo(Paiement::class, 'id_paiement');
    }

    // Une facture peut concerner une formation
    public function formation()
    {
        return $this->belongsTo(Formation::class, 'id_formation');
    }
}
