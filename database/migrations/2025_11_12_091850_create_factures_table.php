<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('factures', function (Blueprint $table) {
            $table->bigIncrements('id_facture'); // PostgreSQL ne supporte pas "unsigned"
            $table->string('numero_facture', 50)->unique();
            $table->timestamp('date_facture')->useCurrent(); // PostgreSQL préfère timestamp
            $table->decimal('montant', 10, 2);

            // Liens optionnels avec FK explicites
            $table->bigInteger('id_commande')->nullable()->unique();
            $table->bigInteger('id_paiement')->nullable()->unique();
            $table->bigInteger('id_formation')->nullable()->unique();

            $table->timestamps();

            $table->foreign('id_commande')
                  ->references('id_commande')
                  ->on('commandes')
                  ->onDelete('set null');

            $table->foreign('id_paiement')
                  ->references('id_paiement')
                  ->on('paiements')
                  ->onDelete('set null');

            $table->foreign('id_formation')
                  ->references('id_formation')
                  ->on('formations')
                  ->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('factures');
    }
};