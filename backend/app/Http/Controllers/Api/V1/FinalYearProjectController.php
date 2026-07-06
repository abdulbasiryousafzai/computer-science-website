<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\FinalYearProjectResource;
use App\Models\Final_Year_Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FinalYearProjectController extends Controller
{
    public function index()
    {
        try {
            $projects = Final_Year_Project::with('department')
                ->orderBy('id', 'desc')
                ->get();

            return FinalYearProjectResource::collection($projects);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch projects: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'title' => 'required|string|max:255',
                'students_names' => 'required|string',
                'description' => 'required|string',
                'project_year' => 'required|string',
                'department_id' => 'required|exists:departments,id',
                'image_url' => 'required|image|mimes:jpg,jpeg,png,webp',
            ]);

            $data = $request->only([
                'title', 'students_names', 'description', 'project_year', 'department_id'
            ]);

            if ($request->hasFile('image_url')) {
                $data['image_url'] = $request->file('image_url')->store('finalyear_projects', 'public');
            }

            $project = Final_Year_Project::create($data);

            return new FinalYearProjectResource($project->load('department'));

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to create project: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show($id)
    {
    }

    public function update(Request $request, $id)
    {
        try {
            $project = Final_Year_Project::findOrFail($id);
            $request->validate([
                'title' => 'required|string|max:255',
                'students_names' => 'required|string',
                'description' => 'required|string',
                'project_year' => 'required|string',
                'department_id' => 'required|exists:departments,id',
                'image_url' => 'nullable|image|mimes:jpg,jpeg,png,webp', // FIXED
            ]);

            $data = $request->only([
                'title', 'students_names', 'description', 'project_year', 'department_id'
            ]);

            // Handle image update
            if ($request->hasFile('image_url')) {

                // delete old image if exists
                if ($project->image_url && Storage::disk('public')->exists($project->image_url)) {
                    Storage::disk('public')->delete($project->image_url);
                }

                $data['image_url'] = $request->file('image_url')->store('finalyear_projects', 'public');
            }

            $project->update($data);

            return new FinalYearProjectResource($project->load('department'));

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to update project: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $project = Final_Year_Project::findOrFail($id);

            // delete image if exists
            if ($project->image_url && Storage::disk('public')->exists($project->image_url)) {
                Storage::disk('public')->delete($project->image_url);
            }

            $project->delete();

            return response()->json([
                'message' => 'Project deleted successfully',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to delete project: ' . $e->getMessage(),
            ], 500);
        }
    }
}
