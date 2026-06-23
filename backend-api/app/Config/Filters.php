<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;
use App\Filters\CorsFilter;
use App\Filters\AuthFilter;

class Filters extends BaseConfig
{
    public array $aliases = [
        'csrf'          => \CodeIgniter\Filters\CSRF::class,
        'toolbar'       => \CodeIgniter\Filters\DebugToolbar::class,
        'honeypot'      => \CodeIgniter\Filters\Honeypot::class,
        'invalidchars'  => \CodeIgniter\Filters\InvalidChars::class,
        'secureheaders' => \CodeIgniter\Filters\SecureHeaders::class,
        'cors'          => CorsFilter::class,
        'auth'          => AuthFilter::class,
    ];

    public array $globals = [
        'before' => [
            'cors',
            // 'csrf', // nonaktifkan csrf untuk REST API
        ],
        'after'  => [],
    ];

    public array $methods = [];

    public array $filters = [];
}