<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('trains', function (Blueprint $table) {
        $table->id();
        $table->string('depart');
        $table->string('arrivee');
        $table->date('jour');
        $table->string('heure_depart', 5);
        $table->string('heure_arrivee', 5);
        $table->unsignedInteger('prix');
        $table->unsignedInteger('places');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trains');
    }
};
