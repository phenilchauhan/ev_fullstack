<?php
namespace App\Http\Controllers\Api;


use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;


class UserController extends Controller
{
// GET /api/users?role=Author
    public function index(Request $request)
    {
        $role = $request->query('role');
        $query = User::with('roles');


        if ($role) {
                        $valid = ['Author','Editor','Subscriber','Administrator'];
                        abort_unless(in_array($role, $valid, true), 422, 'Invalid role filter');
                        $query->whereHas('roles', fn($q) => $q->where('name', $role));
                    }


    return response()->json([
    'data' => $query->orderBy('id','desc')->get(),
    ]);
}


// POST /api/users
    public function store(StoreUserRequest $request)
    {
        $payload = $request->validated();


        return DB::transaction(function () use ($payload) {
        $user = User::create([
        'name' => $payload['name'],
        'email' => $payload['email'],
    ]);


        $roleIds = Role::whereIn('name', $payload['roles'])->pluck('id');
        $user->roles()->sync($roleIds);


        return response()->json([
        'message' => 'User created',
        'data' => $user->load('roles'),
        ], 201);
        });
    }
}