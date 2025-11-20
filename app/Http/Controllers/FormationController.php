<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FormationController extends Controller
{
    public function mesInscriptions()
    {
        return response()->json([
            'message' => 'Cette route est prête. La logique sera ajoutée dans le module formations.'
        ]);
    }
}