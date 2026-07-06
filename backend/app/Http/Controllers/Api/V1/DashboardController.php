<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Teacher;
use App\Models\Subject;
use App\Models\Internship;
use App\Models\Seminar;
use App\Models\Department;
use App\Models\Final_Year_Project;
use App\Models\Research;
use App\Models\News;
use App\Models\Result;
use App\Models\Top_student;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'students'     => Top_student::count(),
            'teachers'     => Teacher::count(),
            'subjects'     => Subject::count(),
            'internships'  => Internship::count(),
            'seminars'     => Seminar::count(),
            'departments'  => Department::count(),
            'research'     => Research::count(),
            'news'         => News::count(),
            'results'      => Result::count(),
            "Final_Year_Project"=>Final_Year_Project::count(),
        ]);
    }
}
