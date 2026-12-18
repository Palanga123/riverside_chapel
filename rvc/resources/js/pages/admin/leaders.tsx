import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { dashboard } from '@/routes';
import type { LeaderItem } from '@/types';

interface AdminLeaderItem extends LeaderItem {
    show_on_leadership_team: boolean;
    is_active: boolean;
    sort_order: number;
    ministries_count?: number;
}

interface LeadersPageProps {
    leaders: AdminLeaderItem[];
}

export default function AdminLeaders({ leaders }: LeadersPageProps) {
    const [editing, setEditing] = useState<AdminLeaderItem | null>(null);
    const [showForm, setShowForm] = useState(false);

    const form = useForm({
        name: '',
        role: '',
        bio: '',
        email: '',
        phone: '',
        photo_path: '',
        show_on_leadership_team: false,
        is_active: true,
        sort_order: 0,
    });

    const openCreate = () => {
        setEditing(null);
        form.setData({
            name: '',
            role: '',
            bio: '',
            email: '',
            phone: '',
            photo_path: '',
            show_on_leadership_team: false,
            is_active: true,
            sort_order: leaders.length + 1,
        });
        form.clearErrors();
        setShowForm(true);
    };

    const openEdit = (leader: AdminLeaderItem) => {
        setEditing(leader);
        form.setData({
            name: leader.name,
            role: leader.role ?? '',
            bio: leader.bio ?? '',
            email: leader.email ?? '',
            phone: leader.phone ?? '',
            photo_path: leader.photo_path ?? '',
            show_on_leadership_team: leader.show_on_leadership_team,
            is_active: leader.is_active,
            sort_order: leader.sort_order ?? 0,
        });
        form.clearErrors();
        setShowForm(true);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (editing) {
            form.put(`/dashboard/leaders/${editing.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setShowForm(false);
                    setEditing(null);
                },
            });
        } else {
            form.post('/dashboard/leaders', {
                preserveScroll: true,
                onSuccess: () => {
                    setShowForm(false);
                    form.reset();
                },
            });
        }
    };

    const remove = (leader: AdminLeaderItem) => {
        if (!window.confirm(`Delete "${leader.name}"? Any assigned ministries will become unassigned.`)) {
            return;
        }
        router.delete(`/dashboard/leaders/${leader.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Leaders" />
            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase text-[#a81d1d]">Church People</p>
                        <h1 className="mt-1 text-2xl font-extrabold text-foreground">Leaders</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage pastors, elders, deacons, and ministry leaders.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center justify-center gap-2 rounded bg-[#a81d1d] px-4 py-2.5 text-xs font-bold uppercase text-white transition-colors hover:bg-[#8f1919]"
                    >
                        <Plus className="size-4" />
                        Add Leader
                    </button>
                </div>

                {showForm && (
                    <form
                        onSubmit={submit}
                        className="rounded-lg border border-border bg-card p-6 space-y-4"
                    >
                        <div className="flex items-center justify-between border-b border-border pb-3">
                            <h2 className="text-base font-bold text-foreground">
                                {editing ? `Edit "${editing.name}"` : 'New Leader'}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <X className="size-4" />
                            </button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Full Name &amp; Title *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    placeholder="e.g. Pastor John Smith"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                                {form.errors.name && (
                                    <p className="mt-1 text-xs text-red-600">{form.errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Role / Position
                                </label>
                                <input
                                    type="text"
                                    value={form.data.role}
                                    onChange={(e) => form.setData('role', e.target.value)}
                                    placeholder="e.g. Senior Pastor"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Public Email
                                </label>
                                <input
                                    type="email"
                                    value={form.data.email}
                                    onChange={(e) => form.setData('email', e.target.value)}
                                    placeholder="optional"
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                                {form.errors.email && (
                                    <p className="mt-1 text-xs text-red-600">{form.errors.email}</p>
                                )}
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Public Phone
                                </label>
                                <input
                                    type="text"
                                    value={form.data.phone}
                                    onChange={(e) => form.setData('phone', e.target.value)}
                                    placeholder="+260..."
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground">
                                    Photo URL / Path
                                </label>
                                <input
                                    type="text"
                                    value={form.data.photo_path}
                                    onChange={(e) => form.setData('photo_path', e.target.value)}
                                    placeholder="/storage/leaders/..."
                                    className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-semibold text-foreground">
                                Short Bio
                            </label>
                            <textarea
                                rows={3}
                                value={form.data.bio}
                                onChange={(e) => form.setData('bio', e.target.value)}
                                placeholder="2–3 sentences about this leader..."
                                className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.show_on_leadership_team}
                                    onChange={(e) =>
                                        form.setData('show_on_leadership_team', e.target.checked)
                                    }
                                />
                                <span>Show in Our Leadership Team</span>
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
                                {editing ? 'Save Changes' : 'Create Leader'}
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
                                <th className="px-4 py-3 font-semibold">Name</th>
                                <th className="px-4 py-3 font-semibold">Role</th>
                                <th className="px-4 py-3 font-semibold">Contact</th>
                                <th className="px-4 py-3 font-semibold">Ministries</th>
                                <th className="px-4 py-3 font-semibold">Leadership Team</th>
                                <th className="px-4 py-3 text-right font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {leaders.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-8 text-center text-muted-foreground"
                                    >
                                        No leaders added yet.
                                    </td>
                                </tr>
                            ) : (
                                leaders.map((leader) => (
                                    <tr key={leader.id} className="hover:bg-muted/20">
                                        <td className="px-4 py-3 font-semibold text-foreground">
                                            {leader.name}
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {leader.role || '—'}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-muted-foreground">
                                            {leader.email || leader.phone ? (
                                                <div>
                                                    {leader.email && <div>{leader.email}</div>}
                                                    {leader.phone && <div>{leader.phone}</div>}
                                                </div>
                                            ) : (
                                                '—'
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-muted-foreground">
                                            {leader.ministries_count ?? 0}
                                        </td>
                                        <td className="px-4 py-3 text-xs font-semibold">
                                            {leader.show_on_leadership_team ? (
                                                <span className="text-green-700 dark:text-green-400">
                                                    Featured
                                                </span>
                                            ) : (
                                                <span className="text-muted-foreground">
                                                    Ministry Only
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEdit(leader)}
                                                    className="rounded border border-border p-1.5 text-muted-foreground hover:border-[#24335c] hover:text-foreground"
                                                    aria-label={`Edit ${leader.name}`}
                                                >
                                                    <Pencil className="size-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => remove(leader)}
                                                    className="rounded border border-border p-1.5 text-muted-foreground hover:border-red-600 hover:text-red-600"
                                                    aria-label={`Delete ${leader.name}`}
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

AdminLeaders.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Leaders', href: '/dashboard/leaders' },
    ],
};
