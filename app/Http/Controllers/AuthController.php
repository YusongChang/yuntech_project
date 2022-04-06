<?php

namespace App\Http\Controllers;

use App\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    /**
     * Create a new AuthController instance
     *
     * @return void
     */
    public function __construct()
    {
        // login 階段不用驗證
        $this->middleware('auth:api', ['except' => ['login', 'refresh']]);
    }
    /**
     * Get a JWT via given credentials.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function login()
    {

        $credentials = Validator::make(request()->all(), [
            'account' => 'required|max:20|min:5',
            'password' => 'required|max:20|min:5',
        ]);

        if ($credentials->fails()) {
            return response()->json([
                'access_token' => false,
                'message' => '帳號或密碼輸入錯誤!',
            ], 422);
        }

        if (!$token = Auth::guard()->attempt(request()->all())) {
            return response()->json([
                'access_token' => false,
                'message' => '此帳號不存在',
            ], 422);
        }

        return $this->respondWithToken($token);
    }
    /**
     * Get a authenticated User.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getAuthUser()
    {
        return response()->json(Auth::guard()->user());
    }
    /**
     * Log the user out(Invalidate the Token).
     *
     * @return \Illuminate\Http\JsonResponse
     */

    public function logout()
    {
        // 若沒 access token 或過期，用 postman 打會報 route[login] no defined.
        Auth::guard()->logout();

        return response()->json(['message' => '登出成功!'], 201);
    }
    /**
     * Refresh a Token.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function refresh()
    {
        return $this->respondWithToken(Auth::guard()->refresh());
    }
    /**
     * response JSON format include Token
     *
     */
    protected function respondWithToken($token)
    {
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => Auth::guard()->factory()->getTTL()."(mins)",
            'message' => '登入成功!',
        ], 201);
    }

    public function register()
    {
        try {
            $validator = Validator::make(request()->all(), [
                'name' => 'required|string',
                'account' => 'required|max:20|min:5',
                'password' => 'required|max:20|min:5',
            ]);

            if ($validator->fails()) {
                return response()->json($validator->errors(), 422);
            }

            $user = User::create([
                'name' => request(['name']),
                'account' => request(['account']),
                'password' => Hash::make(request(['password'])),
            ]);

            return response()->json('註冊成功!', 200);
        } catch (Exception $e) {
            return response()->json('帳號已經存在!', 422);
        }
    }
}
