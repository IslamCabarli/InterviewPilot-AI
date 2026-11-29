<?php

return [
    'default' => 'free',

    'plans' => [
        'free' => [
            'name' => 'Free',
            'interviews_per_month' => 2,
            'voice' => false,
            'cv' => false,
            'full_report' => false,
        ],
        'pro' => [
            'name' => 'Pro',
            'interviews_per_month' => 20,
            'voice' => true,
            'cv' => true,
            'full_report' => true,
            // Provayder -> interval -> məhsul ID-si
            'products' => [
                'polar' => [
                    'monthly' => env('POLAR_PRODUCT_PRO_MONTHLY'),
                    'yearly' => env('POLAR_PRODUCT_PRO_YEARLY'),
                ],
            ],
        ],
    ],
];
