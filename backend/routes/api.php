<?php
use App\Models\Hotel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\TrainController;
use App\Http\Controllers\AdminController;
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/test', function () {
    return response()->json([
        'message' => 'Bonjour depuis Laravel',
    ]);
});

Route::get('/hotels', function (Request $request) {
    $query = Hotel::query();

    if ($request->filled('ville')) {
        $query->where('ville', $request->ville);
    }

    if ($request->filled('prix_max')) {
        $query->where('prix', '<=', $request->prix_max);
    }

    return $query->orderByDesc('note')->get();
});

Route::get('/hotels/{id}', function ($id) {
    return Hotel::findOrFail($id);
});
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::delete('/bookings/{id}', [BookingController::class, 'destroy']);
});
Route::get('/hotels/{id}/rooms', [BookingController::class, 'chambres']);
Route::get('/trains', [TrainController::class, 'index']);

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('/stats', [AdminController::class, 'stats']);
    Route::get('/bookings', [AdminController::class, 'bookings']);
    Route::get('/tickets', [AdminController::class, 'tickets']);
    Route::get('/users', [AdminController::class, 'users']);
    Route::post('/hotels', [AdminController::class, 'storeHotel']);
    Route::delete('/hotels/{id}', [AdminController::class, 'destroyHotel']);
    Route::get('/trains', [AdminController::class, 'trains']);
Route::post('/trains', [AdminController::class, 'storeTrain']);
Route::delete('/trains/{id}', [AdminController::class, 'destroyTrain']);
});