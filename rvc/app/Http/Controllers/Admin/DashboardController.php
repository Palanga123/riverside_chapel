<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactDetail;
use App\Models\Leader;
use App\Models\Ministry;
use App\Models\User;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $hasMinistries = Schema::hasTable('ministries');
        $hasLeaders = Schema::hasTable('leaders');
        $hasContacts = Schema::hasTable('contact_details');

        $stats = [
            'ministries' => $hasMinistries ? Ministry::query()->count() : 0,
            'activeMinistries' => $hasMinistries ? Ministry::query()->active()->count() : 0,
            'leaders' => $hasLeaders ? Leader::query()->count() : 0,
            'leadershipTeam' => $hasLeaders ? Leader::query()->active()->leadershipTeam()->count() : 0,
            'contacts' => $hasContacts ? ContactDetail::query()->count() : 0,
            'activeContacts' => $hasContacts ? ContactDetail::query()->active()->count() : 0,
            'users' => User::query()->count(),
        ];

        $ministries = $hasMinistries
            ? Ministry::query()
                ->with('leader')
                ->ordered()
                ->limit(6)
                ->get()
                ->map(fn (Ministry $m): array => $m->toWebsiteArray())
                ->values()
                ->all()
            : [];

        return Inertia::render('dashboard', [
            'stats' => $stats,
            'recentMinistries' => $ministries,
        ]);
    }
}
