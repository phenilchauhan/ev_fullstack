<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| All routes here are prefixed with `/api` automatically.
| Example:
|   GET  http://127.0.0.1:8000/api/users
|   POST http://127.0.0.1:8000/api/users
|
*/

// User routes
Route::get('/users', [UserController::class, 'index']);   // list users
Route::post('/add_users', [UserController::class, 'store']);  // create user

// Default Sanctum auth route (optional, can be removed if not needed)
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});