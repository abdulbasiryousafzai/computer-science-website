<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Result;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\ResultRequest;
use App\Http\Resources\ResultResource;
use Illuminate\Support\Facades\Storage;

class ResultController extends Controller
{
    /**
     * Display all results
     */
    public function index()
    {
        $results = Result::with(['subject', 'classes', 'semester'])->orderBy("classes_id")->get();
        return ResultResource::collection($results);
    }

    /**
     * Store a new result with PDF upload
     */
    public function store(ResultRequest $request)
    {
        try {
            if (!Storage::exists('results')) {
                Storage::makeDirectory('results');
            }

            if (!$request->hasFile('result_file')) {
                return response()->json(['message' => 'Result file is required.'], 422);
            }

            $file = $request->file('result_file');

            if (!$file->isValid() || $file->getClientOriginalExtension() !== 'pdf') {
                return response()->json(['message' => 'Invalid PDF file.'], 422);
            }

            $fileName =   '_' . $file->getClientOriginalName();
            $file->storeAs('results', $fileName,"public");

            $result = Result::create([
                'classes_id'  => $request->classes_id,
                'semester_id' => $request->semester_id,
                'subject_id'  => $request->subject_id,
                'result_file' => $fileName,
            ]);

            return response()->json([
                'message' => 'Result uploaded successfully',
                'data'    => new ResultResource($result),
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to upload result.',
                'error'   => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Show a specific result
     */
    public function show($id)
    {
        $result = Result::with(['subject', 'classes', 'semester'])->findOrFail($id);
        return new ResultResource($result);
    }

    /**
     * Update a result (file optional)
     */
    public function update(ResultRequest $request, $id)
    {
        try {
            $result = Result::findOrFail($id);

            // Handle file replacement if provided
            if ($request->hasFile('result_file')) {
                if ($result->result_file && Storage::exists('results/' . $result->result_file)) {
                    Storage::delete('results/' . $result->result_file);
                }

                $file = $request->file('result_file');

                if (!$file->isValid() || $file->getClientOriginalExtension() !== 'pdf') {
                    return response()->json(['message' => 'Invalid PDF file.'], 422);
                }

                $fileName = time() . '_' . $file->getClientOriginalName();
                $file->storeAs('results', $fileName);
                $result->result_file = $fileName;
            }

            $result->update([
                'classes_id'  => $request->classes_id,
                'semester_id' => $request->semester_id,
                'subject_id'  => $request->subject_id,
            ]);

            return response()->json([
                'message' => 'Result updated successfully',
                'data'    => new ResultResource($result),
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update result.',
                'error'   => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a result and its PDF
     */
    public function destroy($id)
    {
        try {
            $result = Result::findOrFail($id);

            if ($result->result_file && Storage::disk('public')->exists('results/' . $result->result_file)) {
                Storage::disk('public')->delete('results/' . $result->result_file);
            }

            $result->delete();

            return response()->json(['message' => 'Result deleted successfully'], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete result.',
                'error'   => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Serve PDF for viewing
     */
    public function view($id)
    {
        $result = Result::findOrFail($id);

        if (
            !$result->result_file ||
            !Storage::disk('public')->exists('results/' . $result->result_file)
        ) {
            return response()->json(['message' => 'File not found'], 404);
        }

        return response()->file(storage_path('app/public/results/' . $result->result_file));
    }
}
