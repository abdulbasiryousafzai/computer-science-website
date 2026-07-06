<?php

namespace App\Http\Controllers;

use App\Http\Requests\downlaodRequest;
use App\Http\Resources\downloadResource;
use App\Models\Download;
use Illuminate\Support\Facades\Storage;

class DownloadController extends Controller
{
    public function index()
    {
        return downloadResource::collection(
            Download::orderBy("id","DESC")->paginate(10)
        );
    }

    public function store(downlaodRequest $request)
    {
        $path = $request->file('file')->store('downloads', 'public');

        $download = Download::create([
            'title' => $request->title,
            'description' => $request->description,
            'file' => $path,
        ]);

        return response()->json([
            'message' => 'Download created successfully',
            'data' => new downloadResource($download),
        ], 201);
    }

    public function show(Download $download)
    {
        return new downloadResource($download);
    }

    public function update(downlaodRequest $request, Download $download)
    {
        if ($request->hasFile('file')) {

            if ($download->file && Storage::disk('public')->exists($download->file)) {
                Storage::disk('public')->delete($download->file);
            }

            $download->file = $request->file('file')
                ->store('downloads', 'public');
        }


        $download->title = $request->title;
        $download->description = $request->description;
        $download->save();

        return response()->json([
            'message' => 'Download updated successfully',
            'data' => new downloadResource($download),
        ]);
    }

    public function destroy(Download $download)
    {
        if ($download->file && Storage::disk('public')->exists($download->file)) {
            Storage::disk('public')->delete($download->file);
        }

        $download->delete();

        return response()->json([
            'message' => 'Download deleted successfully',
        ]);
    }
}