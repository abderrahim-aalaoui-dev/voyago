<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Hotel;
use App\Models\Room;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Train;

class AdminController extends Controller
{
    private function verifier(Request $request): void
    {
        abort_unless($request->user()->is_admin, 403, 'Accès réservé aux administrateurs.');
    }

    public function stats(Request $request)
    {
        $this->verifier($request);

        return [
            'hotels' => Hotel::count(),
            'chambres' => Room::count(),
            'utilisateurs' => User::count(),
            'reservations' => Booking::where('statut', 'confirmee')->count(),
            'annulees' => Booking::where('statut', 'annulee')->count(),
            'revenus' => (int) Booking::where('statut', 'confirmee')->sum('prix_total'),
            'billets' => Ticket::where('statut', 'confirme')->count(),
            'revenus_trains' => (int) Ticket::where('statut', 'confirme')->sum('prix_total'),
        ];
    }

    public function bookings(Request $request)
    {
        $this->verifier($request);

        return Booking::with(['user:id,name,email', 'hotel:id,nom,ville', 'room:id,type'])
            ->latest()
            ->get();
    }

    public function tickets(Request $request)
    {
        $this->verifier($request);

        return Ticket::with(['user:id,name,email', 'train'])
            ->latest()
            ->get();
    }

    public function users(Request $request)
    {
        $this->verifier($request);

        return User::select('id', 'name', 'email', 'is_admin', 'created_at')
            ->latest()
            ->get();
    }

    public function storeHotel(Request $request)
    {
        $this->verifier($request);

        $data = $request->validate([
            'nom' => 'required|string|max:255',
            'ville' => 'required|string|max:255',
            'etoiles' => 'required|integer|min:1|max:5',
            'prix' => 'required|integer|min:1',
            'note' => 'nullable|numeric|min:0|max:10',
        ]);

        $hotel = Hotel::create($data);

        Room::create(['hotel_id' => $hotel->id, 'type' => 'Chambre simple', 'capacite' => 1, 'prix_nuit' => (int) round($hotel->prix * 0.8)]);
        Room::create(['hotel_id' => $hotel->id, 'type' => 'Chambre double', 'capacite' => 2, 'prix_nuit' => $hotel->prix]);
        Room::create(['hotel_id' => $hotel->id, 'type' => 'Suite familiale', 'capacite' => 4, 'prix_nuit' => (int) round($hotel->prix * 1.6)]);

        return response()->json($hotel, 201);
    }

    public function destroyHotel(Request $request, $id)
    {
        $this->verifier($request);

        Hotel::findOrFail($id)->delete();

        return response()->json(['message' => 'Hôtel supprimé.']);
    }
    public function trains(Request $request)
{
    $this->verifier($request);

    return Train::where('jour', '>=', today()->toDateString())
        ->orderBy('jour')
        ->orderBy('heure_depart')
        ->limit(200)
        ->get();
}

public function storeTrain(Request $request)
{
    $this->verifier($request);

    $data = $request->validate([
        'depart' => 'required|string|max:100',
        'arrivee' => 'required|string|max:100|different:depart',
        'jour' => 'required|date|after_or_equal:today',
        'heure_depart' => ['required', 'regex:/^([01]\d|2[0-3]):[0-5]\d$/'],
        'heure_arrivee' => ['required', 'regex:/^([01]\d|2[0-3]):[0-5]\d$/'],
        'prix' => 'required|integer|min:1',
        'places' => 'required|integer|min:1|max:500',
    ]);

    return response()->json(Train::create($data), 201);
}

public function destroyTrain(Request $request, $id)
{
    $this->verifier($request);

    Train::findOrFail($id)->delete();

    return response()->json(['message' => 'Train supprimé.']);
}
}