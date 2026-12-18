<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Schema;

/**
 * @property int $id
 * @property string $name
 * @property string|null $role
 * @property string|null $bio
 * @property string|null $email
 * @property string|null $phone
 * @property string|null $photo_path
 * @property bool $show_on_leadership_team
 * @property bool $is_active
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'name',
    'role',
    'bio',
    'email',
    'phone',
    'photo_path',
    'show_on_leadership_team',
    'is_active',
    'sort_order',
])]
class Leader extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'show_on_leadership_team' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * Ministries led by this leader.
     *
     * @return HasMany<Ministry, $this>
     */
    public function ministries(): HasMany
    {
        return $this->hasMany(Ministry::class);
    }

    /**
     * @param  Builder<Leader>  $query
     * @return Builder<Leader>
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * @param  Builder<Leader>  $query
     * @return Builder<Leader>
     */
    public function scopeLeadershipTeam(Builder $query): Builder
    {
        return $query->where('show_on_leadership_team', true);
    }

    /**
     * @param  Builder<Leader>  $query
     * @return Builder<Leader>
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /**
     * Return active leadership team members for the landing page.
     *
     * @return list<array<string, mixed>>
     */
    public static function leadershipTeamForWebsite(): array
    {
        if (! Schema::hasTable('leaders')) {
            return [];
        }

        return static::query()
            ->active()
            ->leadershipTeam()
            ->ordered()
            ->get(['id', 'name', 'role', 'bio', 'email', 'phone', 'photo_path', 'sort_order'])
            ->map(fn (self $leader): array => [
                'id' => $leader->id,
                'name' => $leader->name,
                'role' => $leader->role,
                'bio' => $leader->bio,
                'email' => $leader->email,
                'phone' => $leader->phone,
                'photo_path' => $leader->photo_path,
                'sort_order' => $leader->sort_order,
            ])
            ->values()
            ->all();
    }
}
