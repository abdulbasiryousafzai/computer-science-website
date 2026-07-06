<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\TeacherRequest;
use App\Http\Resources\TeacherResource;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TeacherController extends Controller
{
    /**
     * Display a listing with search & pagination
     */
    public function index(Request $request)
    {
        $query = Teacher::with('department')->orderBy('id', 'ASC');

        if ($request->search) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('shortInfo', 'like', '%' . $request->search . '%');
        }

        $teachers = $query->paginate(5);

        return TeacherResource::collection($teachers);
    }

    /**
     * Store a newly created teacher
     */
    public function store(TeacherRequest $request)
    {
        $data = $request->only([
            'name',
            'shortInfo',
            'department_id',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('Teachers', 'public');
        }

        $teacher = Teacher::create($data);

        return new TeacherResource(
            $teacher->load('department')
        );
    }

    /**
     * Update teacher
     */
    public function update(TeacherRequest $request, string $id)
    {
        $teacher = Teacher::findOrFail($id);

        $data = $request->only([
            'name',
            'shortInfo',
            'department_id',
        ]);

        if ($request->hasFile('image')) {
            if ($teacher->image && Storage::disk('public')->exists($teacher->image)) {
                Storage::disk('public')->delete($teacher->image);
            }

            $data['image'] = $request->file('image')->store('Teachers', 'public');
        }

        $teacher->update($data);

        return new TeacherResource(
            $teacher->load('department')
        );
    }

    /**
     * Delete teacher
     */
    public function destroy(string $id)
    {
        $teacher = Teacher::findOrFail($id);

        if ($teacher->image && Storage::disk('public')->exists($teacher->image)) {
            Storage::disk('public')->delete($teacher->image);
        }

        $teacher->delete();

        return response()->json([
            'message' => 'Teacher deleted successfully'
        ]);
    }
}
