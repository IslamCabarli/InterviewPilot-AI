<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('subscriptions', function (Blueprint $table) {
            $table->timestamp('provider_updated_at')->nullable()->after('ends_at');
        });

        Schema::table('billing_events', function (Blueprint $table) {
            $table->unsignedSmallInteger('attempts')->default(0)->after('error');
        });
    }

    public function down(): void
    {
        Schema::table('subscriptions', function (Blueprint $table) {
            $table->dropColumn('provider_updated_at');
        });

        Schema::table('billing_events', function (Blueprint $table) {
            $table->dropColumn('attempts');
        });
    }
};
