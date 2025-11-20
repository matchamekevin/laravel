<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('commandes', function (Blueprint $table) {
            $table->bigIncrements('id_commande'); // PostgreSQL ne supporte pas "unsigned"
            $table->string('numero_commande', 50)->unique();
            $table->timestamp('date_commande')->useCurrent(); // PostgreSQL préfère timestamp
            $table->string('statut', 20)->default('en_attente');
            $table->decimal('montant_total', 10, 2);
            $table->decimal('montant_commission', 10, 2)->nullable();
            $table->timestamp('date_livraison')->nullable();

            $table->bigInteger('id_utilisateur'); // FK explicite pour PostgreSQL

            $table->timestamps();

            $table->foreign('id_utilisateur')
                  ->references('id_utilisateur')
                  ->on('utilisateurs')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('commandes');
    }
};