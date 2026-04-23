<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    function index() {
       $users= User::select('id', 'name', 'email', 'image')->get();
       return response()->json($users);
    }
    function store(Request $request)
    {
        $imageName = null;

        if ($request->hasFile('image')) {
            $imageName = time() . '.' . $request->image->extension();

            $request->image->move(public_path('images'), $imageName);
        }

        User::create(
            [
                'name' => $request->name,
                'email' => $request->email,
                'password' => $request->password,
                'image'=>$imageName
            ]
        );
        return response()->json([
            "message" => "User created successfully",
            "image" => $imageName
        ]);
    }
}
