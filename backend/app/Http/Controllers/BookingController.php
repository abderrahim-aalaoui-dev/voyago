<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Room;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BookingController extends Controller
{
    private function dejaReservee($roomId, $arrivee, $depart): bool
    {
        return Booking::where('room_id', $roomId)
            ->where('statut', 'confirmee')
            ->where('date_arrivee', '<', $depart)
            ->where('date_depart', '>', $arrivee)
            ->exists();
    }

    public function chambres(Request $request, $hotelId)
    {
        $request->validate([
            'date_arrivee' => 'required|date',
            'date_depart' => 'required|date|after:date_arrivee',
        ]);

        return Room::where('hotel_id', $hotelId)->get()->map(function ($room) use ($request) {
            $room->disponible = !$this->dejaReservee(
                $room->id,
                $request->date_arrivee,
                $request->date_depart
            );
            return $room;
        });
    }

    public function index(Request $request)
    {
        return Booking::with(['hotel', 'room'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'room_id' => 'required|exists:rooms,id',
            'date_arrivee' => 'required|date|after_or_equal:today',
            'date_depart' => 'required|date|after:date_arrivee',
            'personnes' => 'required|integer|min:1|max:10',
            'telephone' => 'required|string|max:30',
        ]);

        return DB::transaction(function () use ($request, $data) {
            $room = Room::lockForUpdate()->findOrFail($data['room_id']);

            if ($data['personnes'] > $room->capacite) {
                return response()->json([
                    'message' => "Cette chambre accepte {$room->capacite} personne(s) maximum.",
                ], 422);
            }

            if ($this->dejaReservee($room->id, $data['date_arrivee'], $data['date_depart'])) {
                return response()->json([
                    'message' => 'Cette chambre est déjà réservée à ces dates.',
                ], 422);
            }

            $nuits = (int) Carbon::parse($data['date_arrivee'])->diffInDays(Carbon::parse($data['date_depart']));

            $booking = Booking::create([
                'user_id' => $request->user()->id,
                'hotel_id' => $room->hotel_id,
                'room_id' => $room->id,
                'date_arrivee' => $data['date_arrivee'],
                'date_depart' => $data['date_depart'],
                'personnes' => $data['personnes'],
                'prix_total' => $nuits * $room->prix_nuit,
                'telephone' => $data['telephone'],
            ]);

            return response()->json($booking, 201);
        });
    }

    public function destroy(Request $request, $id)
    {
        $booking = Booking::where('user_id', $request->user()->id)->findOrFail($id);
        $booking->update(['statut' => 'annulee']);

        return $booking;
    }
}