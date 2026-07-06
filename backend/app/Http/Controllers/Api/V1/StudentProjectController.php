<?php
namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StudentProjectRequest;
use App\Http\Resources\StudentProjectResource;
use App\Models\StudentProject;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class StudentProjectController extends Controller
{
    /**
     * Display all student projects with search and pagination
     */
    public function index(Request $request)
{
    $query = StudentProject::with(['department', 'classes'])->orderBy('id', 'DESC');

    // ===== SEARCH =====
    if ($request->has('search') && $request->search) {
        $search = $request->search;
        $query->where('title', 'LIKE', "%{$search}%")
              ->orWhere('description', 'LIKE', "%{$search}%");
    }

    // ===== PAGINATION =====
    $perPage = $request->get('per_page', 10);
    $projects = $query->paginate($perPage);

    return response()->json([
        'data' => StudentProjectResource::collection($projects),
        'meta' => [
            'current_page' => $projects->currentPage(),
            'last_page'    => $projects->lastPage(),
            'per_page'     => $projects->perPage(),
            'total'        => $projects->total(),
        ],
        'message' => 'Projects fetched successfully'
    ]);
}

    /**
     * Store a new student project
     */
    public function store(StudentProjectRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image_url')) {
            $path = $request->file('image_url')
                ->store('student-projects', 'public');
            $data['image_url'] = $path;
        }

        $project = StudentProject::create($data);

        return new StudentProjectResource(
            $project->load(['department', 'classes'])
        );
    }

    /**
     * Display a single student project
     */
    public function show($id)
    {
        $project = StudentProject::with(['department', 'classes'])->findOrFail($id);

        return new StudentProjectResource($project);
    }

    /**
     * Update a student project
     */
    public function update(StudentProjectRequest $request, $id)
    {
        $project = StudentProject::findOrFail($id);
        $data = $request->validated();

        if ($request->hasFile('image_url')) {
            if ($project->image_url && Storage::disk('public')->exists($project->image_url)) {
                Storage::disk('public')->delete($project->image_url);
            }
            $path = $request->file('image_url')->store('student-projects', 'public');
            $data['image_url'] = $path;
        }

        $project->update($data);

        return new StudentProjectResource(
            $project->load(['department', 'classes'])
        );
    }

    /**
     * Delete a student project
     */
    public function destroy($id)
    {
        $project = StudentProject::findOrFail($id);

        if ($project->image_url && Storage::disk('public')->exists($project->image_url)) {
            Storage::disk('public')->delete($project->image_url);
        }

        $project->delete();

        return response()->json([
            'message' => 'Student project deleted successfully'
        ], 200);
    }
}


