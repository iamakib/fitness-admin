<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Dashboard');
});

Route::get('/login', function () {
    return Inertia::render('Login');
})->name('login');


Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->name('dashboard');

// Blogs
Route::get('/blogs', function () {
    return Inertia::render('Blogs/Index');
});

Route::get('/blogs/create', function () {
    return Inertia::render('Blogs/Create');
});

Route::get('/blogs/{id}/edit', function ($id) {
    return Inertia::render('Blogs/Edit', [
        'id' => $id
    ]);
});

// Videos
Route::get('/videos', function () {
return Inertia::render('Videos/Index');
});

Route::get('/videos/create', function () {
    return Inertia::render('Videos/Create');
});


Route::get('/videos/{id}/edit', function ($id) {
    return Inertia::render('Videos/Edit', [
        'id' => $id
    ]);
});

