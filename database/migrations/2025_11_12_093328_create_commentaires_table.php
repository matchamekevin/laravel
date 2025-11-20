<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('commentaires', function (Blueprint $table) {
            $table->bigIncrements('id_commentaire'); // PostgreSQL ne supporte pas "unsigned"
            $table->text('contenu');
            $table->integer('note')->nullable();
            $table->timestamp('date')->useCurrent(); // PostgreSQL préfère timestamp
            $table->string('commentable_type', 50);
            $table->bigInteger('commentable_id'); // remplacer unsignedBigInteger
            $table->bigInteger('id_utilisateur'); // FK explicite pour PostgreSQL

            $table->timestamps();

            $table->foreign('id_utilisateur')
                  ->references('id_utilisateur')
                  ->on('utilisateurs')
                  ->onDelete('cascade');
        });

        // Contraintes CHECK PostgreSQL-compatible
        DB::statement("
            ALTER TABLE commentaires 
            ADD CONSTRAINT commentaire_note_check 
            CHECK (note IS NULL OR (note >= 1 AND note <= 5))
        ");
        DB::statement("
            ALTER TABLE commentaires 
            ADD CONSTRAINT commentaire_type_check 
            CHECK (commentable_type IN ('PRODUIT','FORMATION','BLOG'))
        ");
    }

    public function down(): void
    {
        Schema::dropIfExists('commentaires');
    }
};