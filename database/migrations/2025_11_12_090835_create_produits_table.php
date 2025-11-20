<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('produits', function (Blueprint $table) {
            $table->bigIncrements('id_produit'); // PostgreSQL ne supporte pas "unsigned"
            $table->string('titre', 200);
            $table->text('description')->nullable();
            $table->decimal('prix', 10, 2);
            $table->string('statut', 20)->default('disponible');
            $table->timestamp('date_creation')->useCurrent(); // PostgreSQL préfère timestamp

            $table->bigInteger('id_pays'); // FK explicite pour PostgreSQL

            $table->timestamps();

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