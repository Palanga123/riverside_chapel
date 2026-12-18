<?php

use App\Http\Controllers\Admin\ContactDetailController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\LeaderController;
use App\Http\Controllers\Admin\MinistryController;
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
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('dashboard')->name('admin.')->group(function () {
        Route::get('contacts', [ContactDetailController::class, 'index'])->name('contacts.index');
        Route::post('contacts', [ContactDetailController::class, 'store'])->name('contacts.store');
        Route::put('contacts/{contact}', [ContactDetailController::class, 'update'])->name('contacts.update');
        Route::delete('contacts/{contact}', [ContactDetailController::class, 'destroy'])->name('contacts.destroy');

        Route::get('leaders', [LeaderController::class, 'index'])->name('leaders.index');
        Route::post('leaders', [LeaderController::class, 'store'])->name('leaders.store');
        Route::put('leaders/{leader}', [LeaderController::class, 'update'])->name('leaders.update');
        Route::delete('leaders/{leader}', [LeaderController::class, 'destroy'])->name('leaders.destroy');

        Route::get('ministries', [MinistryController::class, 'index'])->name('ministries.index');
        Route::post('ministries', [MinistryController::class, 'store'])->name('ministries.store');
        Route::put('ministries/{ministry}', [MinistryController::class, 'update'])->name('ministries.update');
        Route::delete('ministries/{ministry}', [MinistryController::class, 'destroy'])->name('ministries.destroy');
    });
});

require __DIR__.'/settings.php';
