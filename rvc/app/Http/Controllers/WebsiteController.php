<?php

namespace App\Http\Controllers;

use App\Models\Leader;
use App\Models\Ministry;
use Inertia\Inertia;
use Inertia\Response;

class WebsiteController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('website/home', [
            'ministries' => Ministry::listForWebsite(landingOnly: true),
            'leaders' => Leader::leadershipTeamForWebsite(),
        ]);
    }

    public function ministries(): Response
    {
        return Inertia::render('website/ministries', [
            'ministries' => Ministry::listForWebsite(),
        ]);
    }

    public function ministryShow(Ministry $ministry): Response
    {
        abort_unless($ministry->is_active, 404);

        $ministry->load('leader');

        return Inertia::render('website/description', [
            'ministry' => $ministry->toWebsiteArray(),
        ]);
    }

    public function articles(?string $slug = null): Response
    {
        return Inertia::render('website/articles', [
            'slug' => $slug,
        ]);
    }
}
