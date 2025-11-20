<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class LigneCommande
 * Détail d’une commande : produit, quantité et prix.
 *
 * @property int $id_ligne
 * @property int $quantite
 * @property float $prix_unitaire
 * @property float $sous_total
 * @property int $id_commande
 * @property int $id_produit
 */
class LigneCommande extends Model
{
    use HasFactory;

    protected $table = 'lignes_commandes';
    protected $primaryKey = 'id_ligne';

    protected $fillable = [
        'quantite',
        'prix_unitaire',
        'sous_total',
        'id_commande',
        'id_produit',
    ];

    /** Relations */

    // Chaque ligne appartient à une commande
    public function commande()
    {
        return $this->belongsTo(Commande::class, 'id_commande');
    }

    // Chaque ligne concerne un produit
    public function produit()
    {
        return $this->belongsTo(Produit::class, 'id_produit');
    }
}
