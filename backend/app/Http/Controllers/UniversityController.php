<?php

namespace App\Http\Controllers;

use App\Models\University;
use Illuminate\Http\Request;

class UniversityController extends Controller
{
    public function index()
    {
        return response()->json(University::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'evaluated' => 'required|integer',
            'risk_rate' => 'required|numeric',
            'students_in_alert' => 'required|integer',
            'auc' => 'required|numeric'
        ]);

        $university = University::create([
            'name' => $validated['name'],
            'evaluated' => $validated['evaluated'],
            'risk_rate' => $validated['risk_rate'],
            'students_in_alert' => $validated['students_in_alert'],
            'auc' => $validated['auc'],
            'is_baseline' => false
        ]);

        return response()->json($university, 201);
    }

    public function destroy(University $university)
    {
        if ($university->is_baseline) {
            return response()->json(['error' => 'Cannot delete baseline universities'], 403);
        }
        
        $university->delete();
        return response()->json(['message' => 'University deleted successfully']);
    }
}
