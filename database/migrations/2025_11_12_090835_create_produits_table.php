<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration pour créer la table 'produits'.
 * Chaque produit est lié à un pays via une clé étrangère 'id_pays'.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('produits', function (Blueprint $table) {
            $table->bigIncrements('id_produit'); // Clé primaire auto-incrémentée

            $table->string('titre', 200); // Nom du produit
            $table->text('description')->nullable(); // Description libre
            $table->decimal('prix', 10, 2); // Prix avec 2 décimales
            $table->string('statut', 20)->default('disponible'); // Statut par défaut

            $table->timestamp('date_creation')->useCurrent(); // Date d'enregistrement personnalisée

            $table->unsignedBigInteger('id_pays'); // Clé étrangère vers 'pays'

            $table->timestamps(); // Champs created_at et updated_at
            $table->softDeletes(); // ✅ colonne deleted_at pour SoftDeletes

            // Déclaration de la contrainte de clé étrangère
            $table->foreign('id_pays')
                  ->references('id_pays')
                  ->on('pays')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('produits');
    }
};