<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Schema;

/**
 * @property int $id
 * @property int|null $leader_id
 * @property string $name
 * @property string $slug
 * @property string|null $icon
 * @property string|null $motto
 * @property string $short_description
 * @property string|null $description
 * @property string|null $image_path
 * @property string|null $meeting_schedule
 * @property string|null $location
 * @property bool $show_on_landing
 * @property bool $is_active
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Leader|null $leader
 */
#[Fillable([
    'leader_id',
    'name',
    'slug',
    'icon',
    'motto',
    'short_description',
    'description',
    'image_path',
    'meeting_schedule',
    'location',
    'show_on_landing',
    'is_active',
    'sort_order',
])]
class Ministry extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'show_on_landing' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * The leader overseeing this ministry.
     *
     * @return BelongsTo<Leader, $this>
     */
    public function leader(): BelongsTo
    {
        return $this->belongsTo(Leader::class);
    }

    /**
     * @param  Builder<Ministry>  $query
     * @return Builder<Ministry>
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * @param  Builder<Ministry>  $query
     * @return Builder<Ministry>
     */
    public function scopeForLanding(Builder $query): Builder
    {
        return $query->where('show_on_landing', true);
    }

    /**
     * @param  Builder<Ministry>  $query
     * @return Builder<Ministry>
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /**
     * Format a ministry with its leader for Inertia props.
     *
     * @return array<string, mixed>
     */
    public function toWebsiteArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'icon' => $this->icon,
            'motto' => $this->motto,
            'short_description' => $this->short_description,
            'description' => $this->description,
            'image_path' => $this->image_path,
            'meeting_schedule' => $this->meeting_schedule,
            'location' => $this->location,
            'show_on_landing' => $this->show_on_landing,
            'sort_order' => $this->sort_order,
            'leader' => $this->leader ? [
                'id' => $this->leader->id,
                'name' => $this->leader->name,
                'role' => $this->leader->role,
                'email' => $this->leader->email,
                'phone' => $this->leader->phone,
                'photo_path' => $this->leader->photo_path,
            ] : null,
        ];
    }

    /**
     * Return active ministries (with leaders) for Inertia pages.
     *
     * @return list<array<string, mixed>>
     */
    public static function listForWebsite(bool $landingOnly = false): array
    {
        if (! Schema::hasTable('ministries')) {
            return [];
        }

        $query = static::query()
            ->with('leader')
            ->active()
            ->ordered();

        if ($landingOnly) {
            $query->forLanding();
        }

        return $query
            ->get()
            ->map(fn (self $ministry): array => $ministry->toWebsiteArray())
            ->values()
            ->all();
    }
}
