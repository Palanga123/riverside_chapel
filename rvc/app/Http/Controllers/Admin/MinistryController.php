<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Leader;
use App\Models\Ministry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class MinistryController extends Controller
{
    public function index(): Response
    {
        $ministries = Schema::hasTable('ministries')
            ? Ministry::query()->with('leader')->ordered()->get()
            : [];

        $leaders = Schema::hasTable('leaders')
            ? Leader::query()->active()->ordered()->get(['id', 'name', 'role'])
            : [];

        return Inertia::render('admin/ministries', [
            'ministries' => $ministries,
            'leaders' => $leaders,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'leader_id' => ['nullable', 'integer', 'exists:leaders,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:ministries,slug'],
            'icon' => ['nullable', 'string', 'max:64'],
            'motto' => ['nullable', 'string', 'max:255'],
            'short_description' => ['required', 'string'],
            'description' => ['nullable', 'string'],
            'image_path' => ['nullable', 'string', 'max:255'],
            'meeting_schedule' => ['nullable', 'string', 'max:255'],
            'location' => ['nullable', 'string', 'max:255'],
            'show_on_landing' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $validated['slug'] = $validated['slug'] ?: Str::slug($validated['name']);

        Ministry::query()->create($validated);

        return back()->with('status', 'Ministry added.');
    }

    public function update(Request $request, Ministry $ministry): RedirectResponse
    {
        $validated = $request->validate([
            'leader_id' => ['nullable', 'integer', 'exists:leaders,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('ministries', 'slug')->ignore($ministry->id)],
            'icon' => ['nullable', 'string', 'max:64'],
            'motto' => ['nullable', 'string', 'max:255'],
            'short_description' => ['required', 'string'],
            'description' => ['nullable', 'string'],
            'image_path' => ['nullable', 'string', 'max:255'],
            'meeting_schedule' => ['nullable', 'string', 'max:255'],
            'location' => ['nullable', 'string', 'max:255'],
            'show_on_landing' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $validated['slug'] = $validated['slug'] ?: Str::slug($validated['name']);

        $ministry->update($validated);

        return back()->with('status', 'Ministry updated.');
    }

    public function destroy(Ministry $ministry): RedirectResponse
    {
        $ministry->delete();

        return back()->with('status', 'Ministry deleted.');
    }
}
