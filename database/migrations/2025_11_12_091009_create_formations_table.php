<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('formations', function (Blueprint $table) {
            $table->bigIncrements('id_formation'); // PostgreSQL ne supporte pas "unsigned"
            $table->string('titre', 200);
            $table->text('description')->nullable();
            $table->integer('duree')->nullable();
            $table->decimal('prix', 10, 2);
            $table->string('categorie', 100)->nullable();
            $table->date('date_debut')->nullable();
            $table->integer('places_disponibles')->nullable();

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
        Schema::dropIfExists('formations');
    }
};