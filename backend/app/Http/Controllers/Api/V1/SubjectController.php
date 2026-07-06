<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\SubjectRequest;
use App\Http\Resources\SubjectResource;
use App\Models\Subject;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SubjectController extends Controller
{
    // List all subjects
    public function index()
    {
        $subjects = Subject::with(['semester', 'classes'])->orderBy("semester_id","ASC")->paginate(10);
        return SubjectResource::collection($subjects);
    }

    // Create new subject
    public function store(SubjectRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image_url')) {
            $data['image_url'] = $request->file('image_url')
                ->store('subjects', 'public');
        }

        $subject = Subject::create($data);

        return new SubjectResource($subject->load(['semester', 'classes']));
    }

    // Update existing subject
    public function update(SubjectRequest $request, $id)
    {
        $subject = Subject::findOrFail($id);
        $data = $request->validated();

        if ($request->hasFile('image_url')) {
            // Delete old image if exists
            if ($subject->image_url && Storage::disk('public')->exists($subject->image_url)) {
                Storage::disk('public')->delete($subject->image_url);
            }
            $data['image_url'] = $request->file('image_url')
                ->store('subjects', 'public');
        }

        $subject->update($data);

        return new SubjectResource($subject->load(['semester', 'classes']));
    }

    // Delete subject
    public function destroy($id)
    {
        $subject = Subject::findOrFail($id);

        if ($subject->image_url && Storage::disk('public')->exists($subject->image_url)) {
            Storage::disk('public')->delete($subject->image_url);
        }

        $subject->delete();

        return response()->json([
            'message' => 'Subject deleted successfully.'
        ], 200);
    }
}
