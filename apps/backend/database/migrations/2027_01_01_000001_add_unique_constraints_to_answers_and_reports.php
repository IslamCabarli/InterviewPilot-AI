<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Mövcud dublikatlar varsa ən birinci sətiri saxlayıb qalanlarını təmizləyirik
        $duplicateAnswerIds = DB::table('answers as a')
            ->join('answers as b', function ($join) {
                $join->on('a.question_id', '=', 'b.question_id')
                    ->whereColumn('a.id', '>', 'b.id');
            })
            ->pluck('a.id');

        if ($duplicateAnswerIds->isNotEmpty()) {
            DB::table('answers')->whereIn('id', $duplicateAnswerIds)->delete();
        }

        $duplicateReportIds = DB::table('reports as a')
            ->join('reports as b', function ($join) {
                $join->on('a.interview_id', '=', 'b.interview_id')
                    ->whereColumn('a.id', '>', 'b.id');
            })
            ->pluck('a.id');

        if ($duplicateReportIds->isNotEmpty()) {
            DB::table('reports')->whereIn('id', $duplicateReportIds)->delete();
        }

        Schema::table('answers', function (Blueprint $table) {
            $table->unique('question_id', 'answers_question_id_unique');
        });

        Schema::table('reports', function (Blueprint $table) {
            $table->unique('interview_id', 'reports_interview_id_unique');
        });
    }

    public function down(): void
    {
        Schema::table('answers', function (Blueprint $table) {
            $table->dropUnique('answers_question_id_unique');
        });

        Schema::table('reports', function (Blueprint $table) {
            $table->dropUnique('reports_interview_id_unique');
        });
    }
};
