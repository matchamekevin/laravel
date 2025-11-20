<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pays', function (Blueprint $table) {
            $table->bigIncrements('id_pays'); // PostgreSQL ne supporte pas "unsigned"
            $table->string('nom_pays', 100);
            $table->string('code_pays', 10)->unique();
            $table->string('devise_locale', 10)->nullable();
            $table->string('langue_principale', 50)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pays');
    }
};