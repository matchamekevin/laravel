<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('paiements', function (Blueprint $table) {
            $table->bigIncrements('id_paiement'); // PostgreSQL ne supporte pas "unsigned"
            $table->string('reference_transaction', 100)->unique();
            $table->string('moyen_paiement', 50);
            $table->string('statut_paiement', 20)->default('en_attente');
            $table->decimal('montant', 10, 2);
            $table->timestamp('date_paiement')->useCurrent(); // PostgreSQL préfère timestamp

            $table->bigInteger('id_commande')->unique(); // FK explicite pour PostgreSQL

            $table->timestamps();

            $table->foreign('id_commande')
                  ->references('id_commande')
                  ->on('commandes')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('paiements');
    }
};