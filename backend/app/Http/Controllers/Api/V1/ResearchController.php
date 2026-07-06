<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\ResearchRequest;
use App\Http\Resources\ResearchResource;
use App\Models\Research;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ResearchController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 10);
        $research = Research::orderBy('id', 'DESC')
            ->paginate($perPage);
        return ResearchResource::collection($research);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ResearchRequest $request)
    {
        $data=$request->validated();
        if($request->hasFile("img_url")){
            $data['img_url']=$request->file("img_url")->store('research','public');
        }
        $research =Research::create($data);
        return  new  ResearchResource($research);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ResearchRequest $request, string $id)
    {
        $research=Research::find($id);
        $data = $request->validated();

        if ($request->hasFile('img_url')) {
            if ($research->img_url) {
                Storage::disk("public")->delete($research->img_url);
            }

            $data['img_url'] = $request->file('img_url')
                ->store('research', 'public');
        }

        $research->update($data);
        return new ResearchResource($research);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $research = Research::findOrFail($id);

        if ($research->img_url) {
            Storage::disk('public')->delete($research->img_url);
        }

        $research->delete();

        return response()->json([
            'message' => 'research deleted successfully'
        ]);
    }
}
