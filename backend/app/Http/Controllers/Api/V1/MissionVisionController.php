<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Mission_Vission;
use Illuminate\Http\Request;

class MissionVisionController extends Controller
{
    public function index()
    {
        $mission = Mission_Vission::orderBy('id', 'DESC')->get();

        return response()->json($mission, 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:500',
            'description' => 'required|string| max:1000',
        ]);
        $mission = new Mission_Vission;
        $mission->title = $request->title;
        $mission->description = $request->description;
        $mission->save();

        return response()->json($mission, 201);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => 'required|string|max:500',
            'description' => 'required|string| max:1000',
        ]);
        $mission = Mission_Vission::find($id);
        if (! $mission) {
            return response()->json(['message' => "The $id not found"]);
        }
        $mission->title = $request->title;
        $mission->description = $request->description;
        $mission->save();

        return response()->json(['message' => 'Record Updated Succesfully']);
    }

    public function destory($id)
    {
        $mission = Mission_Vission::find($id);
        $mission->delete();

        return response()->json(['message' => 'Record Deleted successfully']);
    }
}
