<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\SeminarRequest;
use App\Http\Resources\SeminarResource;
use App\Models\Seminar;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SeminarController extends Controller
{
    /**
     * Display paginated list of seminars
     */
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);

        $seminars = Seminar::orderBy('date', 'DESC')
            ->paginate($perPage);

        return SeminarResource::collection($seminars);
    }

    /**
     * Store new seminar
     */
    public function store(SeminarRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')
                ->store('seminars', 'public');
        }

        $seminar = Seminar::create($data);

        return new SeminarResource($seminar);
    }

    /**
     * Show single seminar
     */
    public function show($id)
    {
    }

    /**
     * Update seminar
     */
    public function update(SeminarRequest $request, $id)
    {
        $seminar = Seminar::findOrFail($id);
        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($seminar->image) {
                Storage::disk('public')->delete($seminar->image);
            }

            $data['image'] = $request->file('image')
                ->store('seminars', 'public');
        }

        $seminar->update($data);

        return new SeminarResource($seminar);
    }

    /**
     * Delete seminar
     */
    public function destroy($id)
    {
        $seminar = Seminar::findOrFail($id);

        if ($seminar->image) {
            Storage::disk('public')->delete($seminar->image);
        }

        $seminar->delete();

        return response()->json([
            'message' => 'Seminar deleted successfully'
        ]);
    }
}
