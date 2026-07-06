<?php

use App\Http\Controllers\Api\V1\SubjectsController;
use App\Http\Controllers\Api\V1\ClassesController;
use App\Http\Controllers\Api\V1\DepartmentController;
use App\Http\Controllers\Api\V1\InternshipController;
use App\Http\Controllers\Api\V1\MissionVisionController;
use App\Http\Controllers\Api\V1\NewsController;
use App\Http\Controllers\Api\V1\StudentProjectController;
use App\Http\Controllers\Api\V1\SubjectController;
use App\Http\Controllers\Api\V1\TeacherController;
use App\Http\Controllers\Committee_MemberController;
use App\Http\Controllers\CommitteeController;
use App\Http\Controllers\HomeNewsController;
use App\Http\Controllers\SubjectAllContorller;
use App\Http\Controllers\TeachersAllController;

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\UserAuthController;
use App\Http\Controllers\DownloadController;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('V1')->middleware('auth:sanctum')->group(function () {
    Route::put('/profile', [AuthController::class, 'updateProfile']);
});
Route::middleware('auth:sanctum')->delete('/deleteProfile', [AuthController::class, 'deleteProfile']);
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::group(['prefix' => 'V1'], function () {
    // Public Routes
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // Forgot/Reset password for React admin UI
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);

    Route::get("user", [AuthController::class, "index"]);


    // Protected Routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);

        // Admin user management
        Route::put('/users/{id}', [AuthController::class, 'updateById']);
        Route::delete('/users/{id}', [AuthController::class, 'deleteById']);
    });

    Route::get('/mission', [MissionVisionController::class, 'index']);
    Route::post('/store', [MissionVisionController::class, 'store']);
    Route::put('/update/{id}', [MissionVisionController::class, 'update']);
    Route::delete('/delete/{id}', [MissionVisionController::class, 'destory']);
    Route::apiResource('internships', InternshipController::class);
    Route::apiResource('news', NewsController::class);
    Route::apiResource('departments', DepartmentController::class);
    Route::apiResource('finalyearprojects', \App\Http\Controllers\Api\V1\FinalYearProjectController::class);
    Route::apiResource("teachers", TeacherController::class);
    Route::apiResource("classes", ClassesController::class);
    Route::apiResource("student-projects", StudentProjectController::class);
    Route::apiResource('top-students', \App\Http\Controllers\Api\V1\TopStudentController::class);
    Route::apiResource('seminars', \App\Http\Controllers\Api\V1\SeminarController::class);
    Route::apiResource('research', \App\Http\Controllers\Api\V1\ResearchController::class);
    Route::apiResource("semesters", \App\Http\Controllers\Api\V1\SemesterController::class);
    Route::apiResource("results", \App\Http\Controllers\Api\V1\ResultController::class);
    Route::get('results/{result}/view', [\App\Http\Controllers\Api\V1\ResultController::class, 'view']);
    Route::get('dashboard-stats', [\App\Http\Controllers\Api\V1\DashboardController::class, 'index']);
   

    Route::apiResource("subjects", SubjectController::class);
    Route::apiResource("/latestNews", HomeNewsController::class);
    Route::apiResource("/teacherAll", TeachersAllController::class);
    Route::apiResource("/subjectAll", SubjectAllContorller::class);
  
    Route::apiResource("/committee", CommitteeController::class);
    Route::apiResource("/committee_member", Committee_MemberController::class);

    Route::apiResource('/download',DownloadController::class);
});
