<?php

namespace App\Http\Controllers;

use App\Http\Requests\Committee_memberRequest;
use App\Http\Resources\Committee_memberResource;
use App\Models\Committee_Member;

class Committee_MemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $committee_member = Committee_Member::with(["teacher", "committee"])->orderBy("id", "ASC")->get();
        return Committee_memberResource::collection($committee_member);
    }
    public function store(Committee_memberRequest $request)
    {
        $data = $request->validated();
        $committee_member = Committee_Member::create($data);
        return new Committee_memberResource($committee_member->load(["teacher", "committee"]));
    }



    public function update(Committee_memberRequest $request, string $id)
    {
        $data  = $request->validated();
        $committee_member = Committee_Member::find($id);
        $committee_member->update($data);
        return new Committee_memberResource($committee_member->load(["teacher", "committee"]));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $committee_member = Committee_Member::find($id);
        $committee_member->delete();
        return response()->json(" Committee Member deleted succefully ", 200);
    }
}
