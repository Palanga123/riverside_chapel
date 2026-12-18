<?php

namespace Database\Seeders;

use App\Models\Leader;
use App\Models\Ministry;
use Illuminate\Database\Seeder;

class MinistryAndLeaderSeeder extends Seeder
{
    /**
     * Seed church leaders and ministries linked via leader_id.
     */
    public function run(): void
    {
        $leaderRecords = [
            // Church Leadership Team
            [
                'key' => 'john_smith',
                'name' => 'Pastor John Smith',
                'role' => 'Senior Pastor',
                'bio' => 'Pastor John has served Riverside Chapel for over 15 years with a passion for preaching the Word of God and discipling families.',
                'email' => 'john.smith@riverside.org',
                'phone' => '+260 974 323 234',
                'photo_path' => null,
                'show_on_leadership_team' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'key' => 'sarah_wilson',
                'name' => 'Pastor Sarah Wilson',
                'role' => 'Associate Pastor & Counseling',
                'bio' => "Dedicated to pastoral care, women's ministry, and fostering supportive community across all generations.",
                'email' => 'sarah.wilson@riverside.org',
                'phone' => '+260 974 323 235',
                'photo_path' => null,
                'show_on_leadership_team' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'key' => 'michael_brown',
                'name' => 'Pastor Michael Brown',
                'role' => 'Youth & Education Pastor',
                'bio' => 'Focusing on mentoring the next generation and leading dynamic youth programs with sound biblical grounding.',
                'email' => 'michael.brown@riverside.org',
                'phone' => '+260 974 323 236',
                'photo_path' => null,
                'show_on_leadership_team' => true,
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'key' => 'david_thompson',
                'name' => 'Rev. David Thompson',
                'role' => 'Worship & Arts Director',
                'bio' => "Passionate about leading heartfelt, Christ-centered worship that invites the congregation into God's presence.",
                'email' => 'david.thompson@riverside.org',
                'phone' => '+260 974 323 237',
                'photo_path' => null,
                'show_on_leadership_team' => true,
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'key' => 'deacon_martinez',
                'name' => 'Deacon Martinez',
                'role' => 'Head of Administration & Outreach',
                'bio' => 'Overseeing church operations, community outreach, and ensuring all visitors feel welcomed and supported.',
                'email' => 'deacon.martinez@riverside.org',
                'phone' => '+260 974 323 238',
                'photo_path' => null,
                'show_on_leadership_team' => true,
                'is_active' => true,
                'sort_order' => 5,
            ],
            [
                'key' => 'robert_miller',
                'name' => 'Elder Robert Miller',
                'role' => 'Senior Elder & Pastoral Care',
                'bio' => 'Serving the church for over two decades through prayer, elder mentorship, and pastoral visitation.',
                'email' => 'robert.miller@riverside.org',
                'phone' => '+260 974 323 239',
                'photo_path' => null,
                'show_on_leadership_team' => true,
                'is_active' => true,
                'sort_order' => 6,
            ],

            // Additional Ministry Leaders
            [
                'key' => 'elder_thomas',
                'name' => 'Elder Thomas',
                'role' => "Men's Ministry Leader",
                'bio' => null,
                'email' => null,
                'phone' => null,
                'photo_path' => null,
                'show_on_leadership_team' => false,
                'is_active' => true,
                'sort_order' => 7,
            ],
            [
                'key' => 'mark_davis',
                'name' => 'Mark Davis',
                'role' => 'Youth Ministry Leader',
                'bio' => null,
                'email' => null,
                'phone' => null,
                'photo_path' => null,
                'show_on_leadership_team' => false,
                'is_active' => true,
                'sort_order' => 8,
            ],
            [
                'key' => 'emily_clark',
                'name' => 'Emily Clark',
                'role' => "Children's Ministry Leader",
                'bio' => null,
                'email' => null,
                'phone' => null,
                'photo_path' => null,
                'show_on_leadership_team' => false,
                'is_active' => true,
                'sort_order' => 9,
            ],
            [
                'key' => 'david_taylor',
                'name' => 'David Taylor',
                'role' => 'Music & Worship Leader',
                'bio' => null,
                'email' => null,
                'phone' => null,
                'photo_path' => null,
                'show_on_leadership_team' => false,
                'is_active' => true,
                'sort_order' => 10,
            ],
            [
                'key' => 'james_anderson',
                'name' => 'James Anderson',
                'role' => 'Outreach & Missions Leader',
                'bio' => null,
                'email' => null,
                'phone' => null,
                'photo_path' => null,
                'show_on_leadership_team' => false,
                'is_active' => true,
                'sort_order' => 11,
            ],
            [
                'key' => 'paul_harris',
                'name' => 'Paul Harris',
                'role' => 'Bible Study Coordinator',
                'bio' => null,
                'email' => null,
                'phone' => null,
                'photo_path' => null,
                'show_on_leadership_team' => false,
                'is_active' => true,
                'sort_order' => 12,
            ],
        ];

        $leadersByKey = [];

        foreach ($leaderRecords as $record) {
            $key = $record['key'];
            unset($record['key']);

            $leadersByKey[$key] = Leader::query()->updateOrCreate(
                ['name' => $record['name']],
                $record
            );
        }

        $ministryRecords = [
            [
                'name' => "Men's Ministry",
                'slug' => 'mens-ministry',
                'icon' => 'users',
                'motto' => null,
                'short_description' => 'Building strong men of faith, integrity, and spiritual leadership in homes and communities.',
                'description' => null,
                'leader_id' => $leadersByKey['elder_thomas']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => "Women's Ministry",
                'slug' => 'womens-ministry',
                'icon' => 'heart',
                'motto' => null,
                'short_description' => 'Empowering women to grow in discipleship, prayer, and sisterhood in Christ.',
                'description' => null,
                'leader_id' => $leadersByKey['sarah_wilson']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Youth Ministry',
                'slug' => 'youth-ministry',
                'icon' => 'fire',
                'motto' => null,
                'short_description' => 'Engaging the next generation with vibrant faith, sound doctrine, and purpose.',
                'description' => null,
                'leader_id' => $leadersByKey['mark_davis']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'name' => "Children's Ministry",
                'slug' => 'childrens-ministry',
                'icon' => 'child',
                'motto' => "Imiti ikula empanga. A Bemba proverb that translates to: Today's trees are tomorrow's forest.",
                'short_description' => 'Nurturing young hearts with biblical truth, engaging lessons, and joyful care.',
                'description' => null,
                'leader_id' => $leadersByKey['emily_clark']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'name' => 'Music & Worship',
                'slug' => 'music-and-worship',
                'icon' => 'music',
                'motto' => null,
                'short_description' => 'Leading the congregation into deep, heartfelt praise and worship each week.',
                'description' => null,
                'leader_id' => $leadersByKey['david_taylor']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 5,
            ],
            [
                'name' => 'Outreach & Missions',
                'slug' => 'outreach-and-missions',
                'icon' => 'globe',
                'motto' => null,
                'short_description' => "Sharing Christ's love through local outreach, evangelism, and charitable community support.",
                'description' => null,
                'leader_id' => $leadersByKey['james_anderson']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 6,
            ],
            [
                'name' => 'Seniors Fellowship',
                'slug' => 'seniors-fellowship',
                'icon' => 'user-friends',
                'motto' => null,
                'short_description' => 'Honoring and connecting our senior members in fellowship, prayer, and mutual care.',
                'description' => null,
                'leader_id' => $leadersByKey['robert_miller']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 7,
            ],
            [
                'name' => 'Bible Study',
                'slug' => 'bible-study',
                'icon' => 'book-open',
                'motto' => null,
                'short_description' => 'Systematic, in-depth study of Scripture for discipleship and spiritual growth.',
                'description' => null,
                'leader_id' => $leadersByKey['paul_harris']->id,
                'show_on_landing' => true,
                'is_active' => true,
                'sort_order' => 8,
            ],
        ];

        foreach ($ministryRecords as $record) {
            Ministry::query()->updateOrCreate(
                ['slug' => $record['slug']],
                $record
            );
        }
    }
}
