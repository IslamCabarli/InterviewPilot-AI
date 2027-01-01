<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('interviews', function (Blueprint $table) {
            $table->index(['user_id', 'status', 'completed_at'], 'interviews_user_status_completed_idx');
            $table->index(['user_id', 'created_at'], 'interviews_user_created_idx');
        });

        Schema::table('questions', function (Blueprint $table) {
            $table->index(['interview_id', 'order'], 'questions_interview_order_idx');
        });
    }

    public function down(): void
    {
        Schema::table('interviews', function (Blueprint $table) {
            $table->dropIndex('interviews_user_status_completed_idx');
            $table->dropIndex('interviews_user_created_idx');
        });

        Schema::table('questions', function (Blueprint $table) {
            $table->dropIndex('questions_interview_order_idx');
        });
    }
};
