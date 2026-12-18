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
        Schema::create('contact_details', function (Blueprint $table) {
            $table->id();
            $table->string('type', 32); // phone, email, social, link, address, whatsapp
            $table->string('platform', 64)->nullable(); // facebook, instagram, twitter, youtube, google_maps_embed, google_maps_directions, etc.
            $table->string('label');
            $table->text('value');
            $table->text('url')->nullable();
            $table->boolean('show_on_landing')->default(true);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['type', 'is_active', 'sort_order']);
            $table->index(['show_on_landing', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contact_details');
    }
};
