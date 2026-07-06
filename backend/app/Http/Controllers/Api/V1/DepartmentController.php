<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\DepartmentResource;
use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $departments = Department::all();
            return DepartmentResource::collection($departments);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ], 500);
        }
    }

    /**
     * Store a newly created resource.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'detailedDescription' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $data = $request->only(['title', 'description', 'detailedDescription']);

        // Handle image upload
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('departments', 'public');
            $data['image_url'] = '/storage/'.$path;
        }

        $department = Department::create($data);

        return new DepartmentResource($department);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $department = Department::findOrFail($id);

        return new DepartmentResource($department);
    }

    /**
     * Update the specified resource.
     */
    public function update(Request $request, $id)
    {
        $department = Department::findOrFail($id);

        $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'detailedDescription' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $data = $request->only(['title', 'description', 'detailedDescription']);

        // If new image uploaded
        if ($request->hasFile('image')) {

            // Delete old image
            if ($department->image_url && Storage::disk('public')->exists(str_replace('/storage/', '', $department->image_url))) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $department->image_url));
            }

            // Store new image
            $path = $request->file('image')->store('departments', 'public');
            $data['image_url'] = '/storage/'.$path;
        }

        $department->update($data);

        return new DepartmentResource($department);
    }

    /**
     * Remove the specified resource.
     */
    public function destroy($id)
    {
        $department = Department::findOrFail($id);

        // Delete image from storage
        if ($department->image_url) {
            $imagePath = str_replace('/storage/', '', $department->image_url);
            if (Storage::disk('public')->exists($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }
        }

        $department->delete();

        return response()->json([
            'message' => 'Department deleted successfully',
        ], 200);
    }
}
