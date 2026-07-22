<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\University;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        University::create([
            'name' => 'UPS Guayaquil',
            'evaluated' => 295,
            'risk_rate' => 18.7,
            'students_in_alert' => 342,
            'auc' => 0.934,
            'is_baseline' => true
        ]);

        University::create([
            'name' => 'Yachay Tech',
            'evaluated' => 150,
            'risk_rate' => 12.3,
            'students_in_alert' => 189,
            'auc' => 0.946,
            'is_baseline' => true
        ]);

        University::create([
            'name' => 'UTN Ibarra',
            'evaluated' => 310,
            'risk_rate' => 23.4,
            'students_in_alert' => 456,
            'auc' => 0.921,
            'is_baseline' => true
        ]);

        University::create([
            'name' => 'PUCE Quito',
            'evaluated' => 240,
            'risk_rate' => 15.9,
            'students_in_alert' => 260,
            'auc' => 0.939,
            'is_baseline' => true
        ]);
    }
}
