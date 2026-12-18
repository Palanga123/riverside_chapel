<?php

use App\Http\Controllers\WebsiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [WebsiteController::class, 'home'])->name('home');
Route::inertia('/sermons', 'website/sermons')->name('sermons');
Route::get('/ministries', [WebsiteController::class, 'ministries'])->name('ministries');
Route::get('/ministries/{ministry:slug}', [WebsiteController::class, 'ministryShow'])->name('ministries.show');
Route::inertia('/about', 'website/about')->name('about');
Route::inertia('/events', 'website/events')->name('events');
Route::get('/articles/{slug?}', [WebsiteController::class, 'articles'])->name('articles');
Route::inertia('/contact', 'website/contact')->name('contact');
Route::inertia('/ministry-desc', 'website/description')->name('ministry-desc');
Route::inertia('/welcome', 'welcome')->name('welcome');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
