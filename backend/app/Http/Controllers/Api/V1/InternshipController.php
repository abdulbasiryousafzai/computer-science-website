<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Internship;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class InternshipController extends Controller
{
    public function index()
    {
        return response()->json(Internship::all());
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'objective' => 'required|string',
            'description' => 'required|string',
            'duration' => 'required|string|max:255',
            'responsibilities' => 'required|string',
            'opportunities' => 'required|string',
            'supervisor' => 'required|string|max:255',
            'eligibility' => 'required|string',
            'benefits' => 'required|string',
            'img_url' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $data = $request->except('img_url');

        // Upload image to storage/app/public/internships
        $path = $request->file('img_url')->store('internships', 'public');
        $data['img_url'] = $path;

        $internship = Internship::create($data);

        return response()->json($internship, 201);
    }

    public function show(string $id)
    {
        return response()->json(Internship::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $internship = Internship::findOrFail($id);

        $request->validate([
            'title' => 'sometimes|string|max:255',
            'objective' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'duration' => 'sometimes|string|max:255',
            'responsibilities' => 'sometimes|string',
            'opportunities' => 'sometimes|string',
            'supervisor' => 'sometimes|string|max:255',
            'eligibility' => 'sometimes|string',
            'benefits' => 'sometimes|string',
            'img_url' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $data = $request->except('img_url');

        if ($request->hasFile('img_url')) {

            // Delete old image
            if ($internship->img_url && Storage::disk('public')->exists($internship->img_url)) {
                Storage::disk('public')->delete($internship->img_url);
            }

            // Upload new one
            $path = $request->file('img_url')->store('internships', 'public');
            $data['img_url'] = $path;
        }

        $internship->update($data);

        return response()->json($internship);
    }

    public function destroy(string $id)
    {
        $internship = Internship::findOrFail($id);

        // Delete image if exists
        if ($internship->img_url && Storage::disk('public')->exists($internship->img_url)) {
            Storage::disk('public')->delete($internship->img_url);
        }

        $internship->delete();

        return response()->json(['message' => 'Internship deleted successfully']);
    }
}
