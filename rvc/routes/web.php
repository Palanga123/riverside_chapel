<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'website/home')->name('home');
Route::inertia('/sermons', 'website/sermons')->name('sermons');
Route::inertia('/ministries', 'website/ministries')->name('ministries');
Route::inertia('/about', 'website/about')->name('about');
Route::inertia('/ministry-desc', 'website/description')->name('ministry-desc');
Route::inertia('/welcome', 'welcome')->name('welcome');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
