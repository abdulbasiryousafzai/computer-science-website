<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\TopStudentRequest;
use App\Http\Resources\TopStudentResource;
use App\Models\Top_student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TopStudentController extends Controller
{
    /**
     * List top students with search and pagination
     */
    public function index(Request $request)
    {
        $query = Top_student::with(['department', 'classes'])->orderBy('id', 'DESC');

        // ===== SEARCH =====
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where('name', 'LIKE', "%{$search}%");
        }

        // ===== PAGINATION =====
        $perPage = $request->get('per_page', 10);
        $students = $query->paginate($perPage);

        return response()->json([
            'data'=>TopStudentResource::collection($students),
                'meta' => [
                    'current_page' => $students->currentPage(),
                    'last_page'    => $students->lastPage(),
                    'per_page'     => $students->perPage(),
                    'total'        => $students->total(),

            ],]);
    }

    /**
     * Store a new top student
     */
    public function store(TopStudentRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('top-students', 'public');
            $data['image'] = $path;
        }

        $student = Top_student::create($data);

        return (new TopStudentResource($student->load(['department', 'classes'])))
            ->additional(['message' => 'Top student added successfully']);
    }

    /**
     * Display a single top student
     */
    public function show($id)
    {
        $student = Top_student::with(['department', 'classes'])->findOrFail($id);

        return new TopStudentResource($student);
    }

    /**
     * Update a top student
     */
    public function update(TopStudentRequest $request, $id)
    {
        $student = Top_student::findOrFail($id);
        $data = $request->validated();

        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($student->image && Storage::disk('public')->exists($student->image)) {
                Storage::disk('public')->delete($student->image);
            }

            $path = $request->file('image')->store('top-students', 'public');
            $data['image'] = $path;
        }

        $student->update($data);

        return (new TopStudentResource($student->load(['department', 'classes'])))
            ->additional(['message' => 'Top student updated successfully']);
    }

    /**
     * Delete a top student
     */
    public function destroy($id)
    {
        $student = Top_student::findOrFail($id);

        if ($student->image && Storage::disk('public')->exists($student->image)) {
            Storage::disk('public')->delete($student->image);
        }

        $student->delete();

        return response()->json([
            'message' => 'Top student deleted successfully'
        ], 200);
    }
}
