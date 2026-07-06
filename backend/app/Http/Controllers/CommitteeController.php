<?php

namespace App\Http\Controllers;

use App\Http\Requests\CommitteeRequest;
use App\Http\Resources\CommitteeResource;
use App\Models\Committee;

class CommitteeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $committee = Committee::all();
        return CommitteeResource::collection($committee);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CommitteeRequest $request)
    {
        $data = $request->validated();
        $committee = Committee::create($data);
        return  new CommitteeResource($committee);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CommitteeRequest $request, string $id)
    {
        $committee = Committee::find($id);
        $data = $request->validated();
        $committee->update($data);
        return new CommitteeResource($committee);
    }

    public function destroy(string $id)
    {
        $committee = Committee::find($id);
        $committee->delete();
        return response()->json([
            "message" => "Committee Deleted succefully!"
        ]);
    }
}
