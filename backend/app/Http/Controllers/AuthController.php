<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{

    public function logout(Request $request)
    {
        Auth::guard('web')->logout(); //It work's i don't even know why
        $request->session()->invalidate();
        $request->session()->regenerateToken();
    }
}
