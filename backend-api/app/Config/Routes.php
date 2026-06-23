<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->get('/', 'Home::index');

$routes->post('auth/login', 'AuthController::login');
$routes->post('auth/logout', 'AuthController::logout', ['filter' => 'auth']);

$routes->group('', ['filter' => 'auth'], function ($routes) {
    $routes->get('kategori',           'KategoriController::index');
    $routes->get('kategori/(:num)',    'KategoriController::show/$1');
    $routes->post('kategori',          'KategoriController::create');
    $routes->put('kategori/(:num)',    'KategoriController::update/$1');
    $routes->delete('kategori/(:num)','KategoriController::delete/$1');

    $routes->get('supplier',           'SupplierController::index');
    $routes->get('supplier/(:num)',    'SupplierController::show/$1');
    $routes->post('supplier',          'SupplierController::create');
    $routes->put('supplier/(:num)',    'SupplierController::update/$1');
    $routes->delete('supplier/(:num)','SupplierController::delete/$1');

    $routes->get('barang',             'BarangController::index');
    $routes->get('barang/(:num)',      'BarangController::show/$1');
    $routes->post('barang',            'BarangController::create');
    $routes->put('barang/(:num)',      'BarangController::update/$1');
    $routes->delete('barang/(:num)', 'BarangController::delete/$1');
});