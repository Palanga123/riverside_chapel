<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Schema;

/**
 * @property int $id
 * @property string $type
 * @property string|null $platform
 * @property string $label
 * @property string $value
 * @property string|null $url
 * @property bool $show_on_landing
 * @property bool $is_active
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'type',
    'platform',
    'label',
    'value',
    'url',
    'show_on_landing',
    'is_active',
    'sort_order',
])]
class ContactDetail extends Model
{
    public const TYPE_PHONE = 'phone';

    public const TYPE_EMAIL = 'email';

    public const TYPE_SOCIAL = 'social';

    public const TYPE_LINK = 'link';

    public const TYPE_ADDRESS = 'address';

    public const TYPE_WHATSAPP = 'whatsapp';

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
     * Scope to active contact details.
     *
     * @param  Builder<ContactDetail>  $query
     * @return Builder<ContactDetail>
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope to items marked to display on the landing page.
     *
     * @param  Builder<ContactDetail>  $query
     * @return Builder<ContactDetail>
     */
    public function scopeForLanding(Builder $query): Builder
    {
        return $query->where('show_on_landing', true);
    }

    /**
     * Scope to a specific contact type.
     *
     * @param  Builder<ContactDetail>  $query
     * @return Builder<ContactDetail>
     */
    public function scopeOfType(Builder $query, string $type): Builder
    {
        return $query->where('type', $type);
    }

    /**
     * Scope ordered by sort_order then id.
     *
     * @param  Builder<ContactDetail>  $query
     * @return Builder<ContactDetail>
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /**
     * Return active contact details grouped for Inertia pages.
     *
     * @return array{
     *     phones: list<array<string, mixed>>,
     *     emails: list<array<string, mixed>>,
     *     socials: list<array<string, mixed>>,
     *     links: list<array<string, mixed>>,
     *     addresses: list<array<string, mixed>>,
     *     whatsapp: array<string, mixed>|null
     * }
     */
    public static function groupedForWebsite(): array
    {
        $empty = [
            'phones' => [],
            'emails' => [],
            'socials' => [],
            'links' => [],
            'addresses' => [],
            'whatsapp' => null,
        ];

        if (! Schema::hasTable('contact_details')) {
            return $empty;
        }

        $items = static::query()
            ->active()
            ->ordered()
            ->get([
                'id',
                'type',
                'platform',
                'label',
                'value',
                'url',
                'show_on_landing',
                'sort_order',
            ]);

        $map = fn (self $item): array => [
            'id' => $item->id,
            'type' => $item->type,
            'platform' => $item->platform,
            'label' => $item->label,
            'value' => $item->value,
            'url' => $item->url,
            'show_on_landing' => $item->show_on_landing,
            'sort_order' => $item->sort_order,
        ];

        return [
            'phones' => $items->where('type', self::TYPE_PHONE)->map($map)->values()->all(),
            'emails' => $items->where('type', self::TYPE_EMAIL)->map($map)->values()->all(),
            'socials' => $items->where('type', self::TYPE_SOCIAL)->map($map)->values()->all(),
            'links' => $items->where('type', self::TYPE_LINK)->map($map)->values()->all(),
            'addresses' => $items->where('type', self::TYPE_ADDRESS)->map($map)->values()->all(),
            'whatsapp' => $items->where('type', self::TYPE_WHATSAPP)->map($map)->first(),
        ];
    }
}
