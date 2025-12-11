<?php

namespace App\Http\Controllers;

use App\Models\Utilisateur;
use App\Models\Commande;
use App\Models\Formation;

class AdminController extends Controller
{
    /**
     * Dashboard admin : statistiques globales
     */
    public function index()
    {
        return response()->json([
            'utilisateurs_total' => Utilisateur::count(),
            'clients_total'      => Utilisateur::where('role', 'client')->count(),
            'admins_total'       => Utilisateur::where('role', 'admin')->count(),
            'super_admins_total' => Utilisateur::where('role', 'super-admin')->count(),
            'commandes_total'    => Commande::count(),
            'formations_total'   => Formation::count(),
        ]);
    }
}