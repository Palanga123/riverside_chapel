import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { dashboard } from '@/routes';
import type { ContactDetailItem, ContactDetailType } from '@/types';

interface AdminContactItem extends ContactDetailItem {
    is_active: boolean;
}

interface ContactsPageProps {
    contacts: AdminContactItem[];
}

const CONTACT_TYPES: ContactDetailType[] = [
    'phone',
    'email',
    'social',
    'link',
    'address',
    'whatsapp',
];

export default function AdminContacts({ contacts }: ContactsPageProps) {
    const [filterType, setFilterType] = useState<string>('all');
    const [editing, setEditing] = useState<AdminContactItem | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        type: 'phone' as ContactDetailType,
        platform: '',
        label: '',
        value: '',
        url: '',
        show_on_landing: true,
        is_active: true,
        sort_order: 0,
    });

    const openCreate = () => {
        setEditing(null);
        form.setData({
            type: 'phone',
            platform: '',
            label: '',
            value: '',
            url: '',
            show_on_landing: true,
            is_active: true,
            sort_order: contacts.length + 1,
        });
        form.clearErrors();
        setShowForm(true);
    };

    const openEdit = (item: AdminContactItem) => {
        setEditing(item);
        form.setData({
            type: item.type,
            platform: item.platform ?? '',
            label: item.label,
            value: item.value,
            url: item.url ?? '',
            show_on_landing: item.show_on_landing,
            is_active: item.is_active,
            sort_order: item.sort_order,
        });
        form.clearErrors();
        setShowForm(true);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (editing) {
            form.put(`/dashboard/contacts/${editing.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setShowForm(false);
                    setEditing(null);
                },
            });
        } else {
            form.post('/dashboard/contacts', {
                preserveScroll: true,
                onSuccess: () => {
                    setShowForm(false);
                    form.reset();
                },
            });
        }
    };

    const remove = (item: AdminContactItem) => {
        if (!window.confirm(`Delete "${item.label}"?`)) return;
        router.delete(`/dashboard/contacts/${item.id}`, { preserveScroll: true });
    };

    const filtered =
        filterType === 'all' ? contacts : contacts.filter((c) => c.type === filterType);

    return (
        <>
            <Head title="Contact Details" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase text-[#a81d1d]">Website Settings</p>
                        <h1 className="mt-1 text-2xl font-extrabold text-foreground">
                            Contact Details
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage phone numbers, emails, social links, map URLs, and WhatsApp shown
                            on the landing and contact pages.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center justify-center gap-2 rounded bg-[#a81d1d] px-4 py-2.5 text-xs font-bold uppercase text-white transition-colors hover:bg-[#8f1919]"
                    >
                        <Plus className="size-4" />
                        Add Contact Detail
                    </button>
                </div>

                {/* Add / Edit Form */}
                {showForm && (
                    <form
                        onSubmit={submit}
                        className="rounded-lg border border-border bg-card p-6 space-y-4"
                    >
                        <div className="flex items-center justify-between border-b border-border pb-3">
                            <h2 className="text-base font-bold text-foreground">
                                {editing ? `Edit "${editing.label}"` : 'New Contact Detail'}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Type *
                                </label>
                                <select
                                    value={form.data.type}
                                    onChange={(e) =>
                                        form.setData('type', e.target.value as ContactDetailType)
                                    }
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                >
                                    {CONTACT_TYPES.map((t) => (
                                        <option key={t} value={t}>
                                            {t}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Platform / Key
                                </label>
                                <input
                                    type="text"
                                    value={form.data.platform}
                                    onChange={(e) => form.setData('platform', e.target.value)}
                                    placeholder="e.g. facebook, youtube, google_maps_embed"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Label *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.label}
                                    onChange={(e) => form.setData('label', e.target.value)}
                                    placeholder="e.g. Church Office"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                                {form.errors.label && (
                                    <p className="mt-1 text-xs text-red-600">{form.errors.label}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Value *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.value}
                                    onChange={(e) => form.setData('value', e.target.value)}
                                    placeholder="+260 763 959 660 or email or URL"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                                {form.errors.value && (
                                    <p className="mt-1 text-xs text-red-600">{form.errors.value}</p>
                                )}
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Clickable URL (optional)
                                </label>
                                <input
                                    type="text"
                                    value={form.data.url}
                                    onChange={(e) => form.setData('url', e.target.value)}
                                    placeholder="tel:+260..., mailto:..., https://..."
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.show_on_landing}
                                    onChange={(e) =>
                                        form.setData('show_on_landing', e.target.checked)
                                    }
                                />
                                <span>Show on Landing / Footer</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.is_active}
                                    onChange={(e) => form.setData('is_active', e.target.checked)}
                                />
                                <span>Active</span>
                            </label>
                            <div className="flex items-center gap-2">
                                <label className="text-xs font-semibold">Order:</label>
                                <input
                                    type="number"
                                    min={0}
                                    value={form.data.sort_order}
                                    onChange={(e) =>
                                        form.setData('sort_order', Number(e.target.value))
                                    }
                                    className="w-20 rounded border border-border bg-background px-2.5 py-1 text-sm"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded bg-[#24335c] px-5 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-[#1a2544] disabled:opacity-50"
                            >
                                {editing ? 'Save Changes' : 'Create'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="rounded border border-border px-4 py-2 text-xs font-semibold uppercase text-muted-foreground hover:text-foreground"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                {/* Filter bar */}
                <div className="flex flex-wrap gap-2">
                    {['all', ...CONTACT_TYPES].map((type) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => setFilterType(type)}
                            className={`rounded border px-3 py-1.5 text-xs font-semibold uppercase transition-colors ${
                                filterType === type
                                    ? 'border-[#24335c] bg-[#24335c] text-white'
                                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-lg border border-border bg-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Type</th>
                                <th className="px-4 py-3 font-semibold">Label</th>
                                <th className="px-4 py-3 font-semibold">Value</th>
                                <th className="px-4 py-3 font-semibold">Landing</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 text-right font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-muted-foreground"
                                    >
                                        No contact details found.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((item) => (
                                    <tr key={item.id} className="hover:bg-muted/20">
                                        <td className="px-4 py-3 text-xs font-bold uppercase text-[#24335c] dark:text-blue-300">
                                            {item.type}
                                        </td>
                                        <td className="px-4 py-3 font-semibold text-foreground">
                                            {item.label}
                                        </td>
                                        <td className="max-w-xs truncate px-4 py-3 text-muted-foreground">
                                            {item.value}
                                        </td>
                                        <td className="px-4 py-3 text-xs">
                                            {item.show_on_landing ? 'Yes' : 'No'}
                                        </td>
                                        <td className="px-4 py-3 text-xs font-semibold">
                                            {item.is_active ? (
                                                <span className="text-green-700 dark:text-green-400">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="text-muted-foreground">
                                                    Inactive
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEdit(item)}
                                                    className="rounded border border-border p-1.5 text-muted-foreground hover:border-[#24335c] hover:text-foreground"
                                                    aria-label={`Edit ${item.label}`}
                                                >
                                                    <Pencil className="size-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => remove(item)}
                                                    className="rounded border border-border p-1.5 text-muted-foreground hover:border-red-600 hover:text-red-600"
                                                    aria-label={`Delete ${item.label}`}
                                                >
                                                    <Trash2 className="size-3.5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

AdminContacts.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Contact Details', href: '/dashboard/contacts' },
    ],
};
