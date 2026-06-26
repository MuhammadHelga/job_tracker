<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->user()->applications();

        if ($search = $request->input('q')) {
            $query->where(function ($query) use ($search) {
                $query->where('company_name', 'like', "%{$search}%")
                    ->orWhere('position', 'like', "%{$search}%");
            });
        }

        if ($status = $request->input('status')) {
            $query->where('status', $status);
        }

        return response()->json([
            'status' => 'success',
            'data' => $query->orderBy('order')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_name' => 'required|string|max:255',
            'job_url' => 'nullable|string|url',
            'position' => 'required|string|max:255',
            'notes' => 'nullable|string',
            'applied_at' => 'required|date',
            'status' => 'nullable|in:applied,interview,offer,rejected',
        ]);

        $application = $request->user()->applications()->create($validated);

        return response()->json([
            'status' => 'success',
            'data' => $application,
        ], 201);
    }

    public function update(Request $request, Application $application)
    {
        if ($application->user_id !== $request->user()->id) {
            return response()->json([
                'status' => 'error',
                'message' => 'Anda tidak memiliki akses untuk mengedit lamaran ini',
            ], 403);
        }

        $validated = $request->validate([
            'company_name' => 'sometimes|required|string|max:255',
            'job_url' => 'sometimes|nullable|string|url',
            'position' => 'sometimes|required|string|max:255',
            'notes' => 'sometimes|nullable|string',
            'applied_at' => 'sometimes|required|date',
            'status' => 'sometimes|nullable|in:applied,interview,offer,rejected',
        ]);

        $application->update($validated);

        return response()->json([
            'status' => 'success',
            'data' => $application,
        ]);
    }

    public function destroy(Request $request, Application $application)
    {
        if ($application->user_id !== $request->user()->id) {
            return response()->json([
                'status' => 'error',
                'message' => 'Anda tidak memiliki akses untuk menghapus lamaran ini',
            ], 403);
        }

        $application->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Lamaran berhasil dihapus',
        ]);
    }
}
