<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notifications', function (Blueprint $table) {
            $table->bigIncrements('id_notification'); // PostgreSQL ne supporte pas "unsigned"
            $table->text('message');
            $table->string('type', 50);
            $table->timestamp('date')->useCurrent(); // PostgreSQL préfère timestamp

            $table->bigInteger('id_utilisateur'); // FK explicite pour PostgreSQL

            $table->foreign('id_utilisateur')
                  ->references('id_utilisateur')
                  ->on('utilisateurs')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};