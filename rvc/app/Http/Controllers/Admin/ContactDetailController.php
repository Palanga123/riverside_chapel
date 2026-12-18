<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactDetail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ContactDetailController extends Controller
{
    public function index(): Response
    {
        $contacts = Schema::hasTable('contact_details')
            ? ContactDetail::query()->ordered()->get()
            : [];

        return Inertia::render('admin/contacts', [
            'contacts' => $contacts,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'type' => ['required', 'string', Rule::in([
                ContactDetail::TYPE_PHONE,
                ContactDetail::TYPE_EMAIL,
                ContactDetail::TYPE_SOCIAL,
                ContactDetail::TYPE_LINK,
                ContactDetail::TYPE_ADDRESS,
                ContactDetail::TYPE_WHATSAPP,
            ])],
            'platform' => ['nullable', 'string', 'max:64'],
            'label' => ['required', 'string', 'max:255'],
            'value' => ['required', 'string'],
            'url' => ['nullable', 'string'],
            'show_on_landing' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        ContactDetail::query()->create($validated);

        return back()->with('status', 'Contact detail added.');
    }

    public function update(Request $request, ContactDetail $contact): RedirectResponse
    {
        $validated = $request->validate([
            'type' => ['required', 'string', Rule::in([
                ContactDetail::TYPE_PHONE,
                ContactDetail::TYPE_EMAIL,
                ContactDetail::TYPE_SOCIAL,
                ContactDetail::TYPE_LINK,
                ContactDetail::TYPE_ADDRESS,
                ContactDetail::TYPE_WHATSAPP,
            ])],
            'platform' => ['nullable', 'string', 'max:64'],
            'label' => ['required', 'string', 'max:255'],
            'value' => ['required', 'string'],
            'url' => ['nullable', 'string'],
            'show_on_landing' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $contact->update($validated);

        return back()->with('status', 'Contact detail updated.');
    }

    public function destroy(ContactDetail $contact): RedirectResponse
    {
        $contact->delete();

        return back()->with('status', 'Contact detail deleted.');
    }
}
