<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\Train;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TrainController extends Controller
{
    private function placesRestantes(Train $train): int
    {
        $prises = (int) Ticket::where('train_id', $train->id)
            ->where('statut', 'confirme')
            ->sum('passagers');

        return $train->places - $prises;
    }

    public function index(Request $request)
    {
        $query = Train::where('jour', '>=', today()->toDateString());

        if ($request->filled('depart')) {
            $query->where('depart', $request->depart);
        }
        if ($request->filled('arrivee')) {
            $query->where('arrivee', $request->arrivee);
        }
        if ($request->filled('jour')) {
            $query->where('jour', $request->jour);
        }

        return $query->orderBy('jour')->orderBy('heure_depart')->limit(60)->get()
            ->map(function ($train) {
                $train->places_restantes = $this->placesRestantes($train);
                return $train;
            });
    }

    public function mine(Request $request)
    {
        return Ticket::with('train')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
    'train_id' => 'required|exists:trains,id',
    'passagers' => 'required|integer|min:1|max:6',
    'telephone' => 'required|string|max:30',
    'noms_passagers' => 'required|array|min:1',
    'noms_passagers.*' => 'required|string|max:100',
]);
        

        return DB::transaction(function () use ($request, $data) {
            $train = Train::lockForUpdate()->findOrFail($data['train_id']);

            if ($train->jour < today()->toDateString()) {
                return response()->json(['message' => 'Ce train est déjà parti.'], 422);
            }
 if (count($data['noms_passagers']) !== (int) $data['passagers']) {
    return response()->json(['message' => 'Indiquez le nom de chaque passager.'], 422);
}
            if ($data['passagers'] > $this->placesRestantes($train)) {
                return response()->json(['message' => 'Pas assez de places disponibles.'], 422);
               
            }

            $ticket = Ticket::create([
                'user_id' => $request->user()->id,
                'train_id' => $train->id,
                'passagers' => $data['passagers'],
                'prix_total' => $data['passagers'] * $train->prix,
                'telephone' => $data['telephone'],
'noms_passagers' => $data['noms_passagers'],
            ]);

            return response()->json($ticket, 201);
        });
    }

    public function destroy(Request $request, $id)
    {
        $ticket = Ticket::where('user_id', $request->user()->id)->findOrFail($id);
        $ticket->update(['statut' => 'annule']);

        return $ticket;
    }
}