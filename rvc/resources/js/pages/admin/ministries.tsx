import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { dashboard } from '@/routes';
import type { MinistryItem } from '@/types';

interface AdminMinistryItem extends MinistryItem {
    leader_id: number | null;
    is_active: boolean;
}

interface LeaderOption {
    id: number;
    name: string;
    role: string | null;
}

interface MinistriesPageProps {
    ministries: AdminMinistryItem[];
    leaders: LeaderOption[];
}

const ICON_OPTIONS = [
    { value: 'users', label: 'Users (Men / Group)' },
    { value: 'heart', label: 'Heart (Women / Care)' },
    { value: 'fire', label: 'Fire (Youth)' },
    { value: 'child', label: 'Child (Children)' },
    { value: 'music', label: 'Music (Worship)' },
    { value: 'globe', label: 'Globe (Outreach / Missions)' },
    { value: 'user-friends', label: 'Friends (Seniors / Fellowship)' },
    { value: 'book-open', label: 'Book (Bible Study)' },
];

export default function AdminMinistries({ ministries, leaders }: MinistriesPageProps) {
    const [editing, setEditing] = useState<AdminMinistryItem | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        leader_id: '' as string | number,
        name: '',
        slug: '',
        icon: 'users',
        motto: '',
        short_description: '',
        description: '',
        image_path: '',
        meeting_schedule: '',
        location: '',
        show_on_landing: true,
        is_active: true,
        sort_order: 0,
    });

    const openCreate = () => {
        setEditing(null);
        form.setData({
            leader_id: '',
            name: '',
            slug: '',
            icon: 'users',
            motto: '',
            short_description: '',
            description: '',
            image_path: '',
            meeting_schedule: '',
            location: '',
            show_on_landing: true,
            is_active: true,
            sort_order: ministries.length + 1,
        });
        form.clearErrors();
        setShowForm(true);
    };

    const openEdit = (m: AdminMinistryItem) => {
        setEditing(m);
        form.setData({
            leader_id: m.leader_id ?? '',
            name: m.name,
            slug: m.slug,
            icon: m.icon ?? 'users',
            motto: m.motto ?? '',
            short_description: m.short_description,
            description: m.description ?? '',
            image_path: m.image_path ?? '',
            meeting_schedule: m.meeting_schedule ?? '',
            location: m.location ?? '',
            show_on_landing: m.show_on_landing,
            is_active: m.is_active,
            sort_order: m.sort_order,
        });
        form.clearErrors();
        setShowForm(true);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.transform((data) => ({
            ...data,
            leader_id: data.leader_id === '' ? null : Number(data.leader_id),
        }));

        if (editing) {
            form.put(`/dashboard/ministries/${editing.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setShowForm(false);
                    setEditing(null);
                },
            });
        } else {
            form.post('/dashboard/ministries', {
                preserveScroll: true,
                onSuccess: () => {
                    setShowForm(false);
                    form.reset();
                },
            });
        }
    };

    const remove = (m: AdminMinistryItem) => {
        if (!window.confirm(`Delete "${m.name}"?`)) return;
        router.delete(`/dashboard/ministries/${m.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Ministries" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase text-[#a81d1d]">Church Life</p>
                        <h1 className="mt-1 text-2xl font-extrabold text-foreground">Ministries</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Create and update church ministries and assign their leaders.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center justify-center gap-2 rounded bg-[#a81d1d] px-4 py-2.5 text-xs font-bold uppercase text-white transition-colors hover:bg-[#8f1919]"
                    >
                        <Plus className="size-4" />
                        Add Ministry
                    </button>
                </div>

                {showForm && (
                    <form
                        onSubmit={submit}
                        className="rounded-lg border border-border bg-card p-6 space-y-4"
                    >
                        <div className="flex items-center justify-between border-b border-border pb-3">
                            <h2 className="text-base font-bold text-foreground">
                                {editing ? `Edit "${editing.name}"` : 'New Ministry'}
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
                                    Ministry Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    placeholder="e.g. Men's Ministry"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                                {form.errors.name && (
                                    <p className="mt-1 text-xs text-red-600">{form.errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Assigned Leader
                                </label>
                                <select
                                    value={form.data.leader_id}
                                    onChange={(e) => form.setData('leader_id', e.target.value)}
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                >
                                    <option value="">Unassigned</option>
                                    {leaders.map((l) => (
                                        <option key={l.id} value={l.id}>
                                            {l.name}
                                            {l.role ? ` (${l.role})` : ''}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Icon
                                </label>
                                <select
                                    value={form.data.icon}
                                    onChange={(e) => form.setData('icon', e.target.value)}
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                >
                                    {ICON_OPTIONS.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Slug (auto if blank)
                                </label>
                                <input
                                    type="text"
                                    value={form.data.slug}
                                    onChange={(e) => form.setData('slug', e.target.value)}
                                    placeholder="mens-ministry"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                                {form.errors.slug && (
                                    <p className="mt-1 text-xs text-red-600">{form.errors.slug}</p>
                                )}
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Meeting Schedule
                                </label>
                                <input
                                    type="text"
                                    value={form.data.meeting_schedule}
                                    onChange={(e) =>
                                        form.setData('meeting_schedule', e.target.value)
                                    }
                                    placeholder="e.g. Saturdays, 9:00 AM"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    value={form.data.location}
                                    onChange={(e) => form.setData('location', e.target.value)}
                                    placeholder="e.g. Fellowship Hall"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Motto / Proverb (optional)
                                </label>
                                <input
                                    type="text"
                                    value={form.data.motto}
                                    onChange={(e) => form.setData('motto', e.target.value)}
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Banner Image Path (optional)
                                </label>
                                <input
                                    type="text"
                                    value={form.data.image_path}
                                    onChange={(e) => form.setData('image_path', e.target.value)}
                                    placeholder="/storage/ministries/..."
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-semibold text-foreground">
                                Short Description (card summary) *
                            </label>
                            <textarea
                                rows={2}
                                required
                                value={form.data.short_description}
                                onChange={(e) => form.setData('short_description', e.target.value)}
                                className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                            />
                            {form.errors.short_description && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.short_description}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-semibold text-foreground">
                                Full Description (detail page)
                            </label>
                            <textarea
                                rows={4}
                                value={form.data.description}
                                onChange={(e) => form.setData('description', e.target.value)}
                                className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.show_on_landing}
                                    onChange={(e) =>
                                        form.setData('show_on_landing', e.target.checked)
                                    }
                                />
                                <span>Show on Landing Page</span>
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
                                {editing ? 'Save Changes' : 'Create Ministry'}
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

                <div className="overflow-x-auto rounded-lg border border-border bg-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Ministry</th>
                                <th className="px-4 py-3 font-semibold">Leader</th>
                                <th className="px-4 py-3 font-semibold">Schedule</th>
                                <th className="px-4 py-3 font-semibold">Landing</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 text-right font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {ministries.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-muted-foreground"
                                    >
                                        No ministries found.
                                    </td>
                                </tr>
                            ) : (
                                ministries.map((m) => (
                                    <tr key={m.id} className="hover:bg-muted/20">
                                        <td className="px-4 py-3">
                                            <div className="font-semibold text-foreground">
                                                {m.name}
                                            </div>
                                            <div className="max-w-xs truncate text-xs text-muted-foreground">
                                                {m.short_description}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {m.leader?.name ?? 'Unassigned'}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-muted-foreground">
                                            {m.meeting_schedule || '—'}
                                        </td>
                                        <td className="px-4 py-3 text-xs">
                                            {m.show_on_landing ? 'Yes' : 'No'}
                                        </td>
                                        <td className="px-4 py-3 text-xs font-semibold">
                                            {m.is_active ? (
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
                                                    onClick={() => openEdit(m)}
                                                    className="rounded border border-border p-1.5 text-muted-foreground hover:border-[#24335c] hover:text-foreground"
                                                    aria-label={`Edit ${m.name}`}
                                                >
                                                    <Pencil className="size-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => remove(m)}
                                                    className="rounded border border-border p-1.5 text-muted-foreground hover:border-red-600 hover:text-red-600"
                                                    aria-label={`Delete ${m.name}`}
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

AdminMinistries.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Ministries', href: '/dashboard/ministries' },
    ],
};
