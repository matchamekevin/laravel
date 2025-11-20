<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * FormRequest pour valider les données d'entrée d'un produit.
 * Utilisé lors de la création ou mise à jour via l'API.
 */
class ProduitRequest extends FormRequest
{
    /**
     * Autorise toutes les requêtes (à restreindre si besoin).
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Règles de validation pour la création/mise à jour d'un produit.
     * - `statut` est facultatif, mais doit être "disponible" ou "indisponible"
     * - `id_pays` doit être un entier existant dans la table `pays`
     * - Si `statut` est absent, la base applique "disponible" par défaut
     */
    public function rules()
    {
        return [
            'titre' => 'required|string|max:255', // Nom du produit
            'description' => 'nullable|string', // Détails optionnels
            'prix' => 'required|numeric|min:0', // Prix positif
            'statut' => 'nullable|string|in:disponible,indisponible', // Statut commercial
            'date_creation' => 'required|date', // Date d'enregistrement
            'id_pays' => 'required|integer|exists:pays,id_pays', // Clé étrangère vers pays
        ];
    }
}