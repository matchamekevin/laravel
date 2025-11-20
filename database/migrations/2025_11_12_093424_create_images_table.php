<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('images', function (Blueprint $table) {
            $table->bigIncrements('id_image'); // PostgreSQL ne supporte pas "unsigned"
            $table->string('url', 255);
            $table->string('imageable_type', 50);
            $table->bigInteger('imageable_id'); // remplacer unsignedBigInteger
            $table->timestamps();
        });

        // Contrainte CHECK PostgreSQL-compatible
        DB::statement("
            ALTER TABLE images 
            ADD CONSTRAINT imageable_type_check 
            CHECK (imageable_type IN ('PRODUIT','FORMATION','BLOG'))
        ");
    }

    public function down(): void
    {
        Schema::dropIfExists('images');
    }
};