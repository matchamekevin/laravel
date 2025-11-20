<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lignes_commandes', function (Blueprint $table) {
            $table->bigIncrements('id_ligne'); // PostgreSQL ne supporte pas "unsigned"
            $table->integer('quantite');
            $table->decimal('prix_unitaire', 10, 2);
            $table->decimal('sous_total', 10, 2);

            $table->bigInteger('id_commande'); // FK explicite pour PostgreSQL
            $table->bigInteger('id_produit');  // FK explicite pour PostgreSQL

            $table->timestamps();

            $table->foreign('id_commande')
                  ->references('id_commande')
                  ->on('commandes')
                  ->onDelete('cascade');

            $table->foreign('id_produit')
                  ->references('id_produit')
                  ->on('produits')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lignes_commandes');
    }
};