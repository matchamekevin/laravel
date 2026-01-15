<?php

namespace App\Http\Controllers;

use App\Models\Paiement;
use App\Models\Formation;
use App\Models\Commande;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;

class PaiementController extends Controller
{
    /**
     * Initier un paiement pour une formation
     */
    public function payFormation(Request $request, $idFormation)
    {
        $formation = Formation::findOrFail($idFormation);

        $paiement = Paiement::create([
            'reference_transaction' => uniqid('txn_'),
            'moyen_paiement'        => 'FAKE', // plus tard CINETPAY
            'statut_paiement'       => 'en_attente',
            'montant'               => $formation->prix,
            'date_paiement'         => now(),
            'id_formation'          => $formation->id_formation,
            'id_utilisateur'        => $request->id_utilisateur,
        ]);

        return response()->json([
            'message'  => 'Paiement formation initié ✅',
            'paiement' => $paiement
        ]);
    }

    /**
     * Initier un paiement pour une commande (produit)
     */
    public function payCommande(Request $request, $idCommande)
    {
        $commande = Commande::findOrFail($idCommande);

        $paiement = Paiement::create([
            'reference_transaction' => uniqid('txn_'),
            'moyen_paiement'        => 'FAKE',
            'statut_paiement'       => 'en_attente',
            'montant'               => $commande->total,
            'date_paiement'         => now(),
            'id_commande'           => $commande->id_commande,
            'id_utilisateur'        => $request->id_utilisateur,
        ]);

        return response()->json([
            'message'  => 'Paiement commande initié ✅',
            'paiement' => $paiement
        ]);
    }

    /**
     * Afficher un paiement par ID
     */
    public function show($id)
    {
        $paiement = Paiement::with('formation')->findOrFail($id);
    
        return response()->json([
            'paiement' => [
                'id_paiement' => $paiement->id_paiement,
                'reference_transaction' => $paiement->reference_transaction,
                'date_paiement' => $paiement->date_paiement,
                'montant' => $paiement->montant,
                'statut_paiement' => $paiement->statut_paiement,
                'moyen_paiement' => $paiement->moyen_paiement,
                'nom_formation' => $paiement->formation ? $paiement->formation->titre : null, // ✅ ici
            ]
        ]);
    }

    /**
     * Callback de validation (simulation)
     */
    public function callback(Request $request)
    {
        $paiement = Paiement::where('reference_transaction', $request->reference_transaction)->first();

        if ($paiement) {
            $paiement->update([
                'statut_paiement' => 'réussi',
                'date_paiement'   => now(),
            ]);

            return response()->json([
                'message'  => 'Paiement validé ✅',
                'paiement' => $paiement
            ]);
        }

        return response()->json(['message' => 'Transaction introuvable ❌'], 404);
    }

    /**
     * Générer une facture PDF pour un paiement
     */
    public function facture($id)
    {
        $paiement = Paiement::findOrFail($id);

        $pdf = Pdf::loadView('facture', ['paiement' => $paiement]);

        return $pdf->download('facture_'.$paiement->id_paiement.'.pdf');
    }

    

    
}