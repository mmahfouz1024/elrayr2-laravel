<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\Company;
use App\Models\User;
use App\Models\SystemSetting;
use App\Models\ItemCatalog;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Company
        if (!Company::first()) {
            Company::create([
                'name_ar' => 'شركة الرايق للمقاولات الكهروميكانيكية',
                'name_en' => 'Al-Rayeq Electromechanical Contracting Co.',
                'cr_number' => '1010894523',
                'vat_number' => '300984756200003',
                'address' => 'القاهرة، التجمع الخامس - مصر',
                'phone' => '+20 100 889 9772',
                'email' => 'contact@alrayeq-eg.com',
                'logo_url' => '/logo.png',
            ]);
        }

        // 2. Admin User
        $admin = User::where('email', 'admin@alrayeq.com')->first();
        if (!$admin) {
            $admin = User::create([
                'full_name' => 'المهندس / أحمد الرايق',
                'email' => 'admin@alrayeq.com',
                'password' => Hash::make('password123'),
                'role' => 'admin',
                'phone' => '+20 100 889 9772',
                'is_active' => true,
            ]);
        }

        // 3. Demo Site Engineer
        if (!User::where('email', 'engineer@alrayeq.com')->exists()) {
            User::create([
                'full_name' => 'م. محمود علي',
                'email' => 'engineer@alrayeq.com',
                'password' => Hash::make('password123'),
                'role' => 'engineer',
                'phone' => '+20 111 222 3333',
                'is_active' => true,
            ]);
        }

        // 4. System Settings
        $settings = [
            ['setting_key' => 'currency', 'setting_value' => 'EGP', 'description' => 'العملة الأساسية (الجنيه المصري)'],
            ['setting_key' => 'vat_percentage', 'setting_value' => '14', 'description' => 'نسبة ضريبة القيمة المضافة الافتراضية (%)'],
            ['setting_key' => 'retention_percentage', 'setting_value' => '5', 'description' => 'نسبة استقطاع حسن التنفيذ الافتراضية (%)'],
            ['setting_key' => 'advance_payment_percentage', 'setting_value' => '10', 'description' => 'نسبة الدفعة المقدمة الافتراضية (%)'],
        ];

        foreach ($settings as $setting) {
            SystemSetting::updateOrCreate(
                ['setting_key' => $setting['setting_key']],
                ['setting_value' => $setting['setting_value'], 'description' => $setting['description']]
            );
        }

        // 5. Sample Items Catalog
        $items = [
            ['code' => 'P-001', 'name_ar' => 'ماسورة حديد أسود غير ملحومة 2 بوصة', 'category' => 'pipe', 'unit' => 'متر', 'standard_cost' => 450.00],
            ['code' => 'P-002', 'name_ar' => 'ماسورة حديد أسود غير ملحومة 4 بوصة', 'category' => 'pipe', 'unit' => 'متر', 'standard_cost' => 880.00],
            ['code' => 'V-001', 'name_ar' => 'محبس عدم رجوع Check Valve 4 بوصة', 'category' => 'valve', 'unit' => 'عدد', 'standard_cost' => 3200.00],
            ['code' => 'V-002', 'name_ar' => 'محبس فراشة Butterfly Valve 4 بوصة', 'category' => 'valve', 'unit' => 'عدد', 'standard_cost' => 2800.00],
            ['code' => 'S-001', 'name_ar' => 'رشاش حريق Pendent Sprinkler 68C', 'category' => 'sprinkler', 'unit' => 'عدد', 'standard_cost' => 175.00],
            ['code' => 'C-001', 'name_ar' => 'كابل نحاس معزول 4×16 مم2 مقاوم للحريق', 'category' => 'cable', 'unit' => 'متر', 'standard_cost' => 320.00],
            ['code' => 'PMP-001', 'name_ar' => 'طلمبة حريق كهربائية 500 GPM مع لوحة التحكم', 'category' => 'pump', 'unit' => 'مجموعة', 'standard_cost' => 450000.00],
        ];

        foreach ($items as $item) {
            ItemCatalog::updateOrCreate(['code' => $item['code']], $item);
        }
    }
}
