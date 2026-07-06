<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\UserAuthRequest;
use App\Http\Resources\UserAuthResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use App\Mail\ResetPasswordMail;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;


class AuthController extends Controller
{

    /**
     * Get all users
     */
    public function index()
    {
        $users = User::all();

        return UserAuthResource::collection($users);
    }

    /**
     * Update user by id (admin)
     */
    public function updateById(Request $request, int $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'password' => 'required|min:6',
        ]);

        $user = User::findOrFail($id);


        $user->name = $request->input('name');
        $user->email = $request->input('email');
        $user->password = Hash::make($request->input('password'));
        $user->save();

        return response()->json([
            'message' => 'User updated successfully',
            'user' => new UserAuthResource($user)
        ]);
    }

    /**
     * Delete user by id (admin) - cannot delete self
     */
    public function deleteById(Request $request, int $id)
    {
        $authUser = $request->user();


        if ((int) $authUser->id === $id) {
            return response()->json([
                'message' => 'You cannot delete your own account.'
            ], 403);
        }

        $user = User::findOrFail($id);
        $user->tokens()->delete();
        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully'
        ]);
    }


    /**
     * Register User
     */
    public function register(UserAuthRequest $request)
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'User registered successfully',
            'user' => new UserAuthResource($user),
            'token' => $token
        ], 201);
    }

    /**
     * Login User
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        $user = User::where('email', $request->email)->first();

        // ✅ delete old tokens (IMPORTANT FIX)
        $user->tokens()->delete();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful',
            'user' => new UserAuthResource($user),
            'token' => $token
        ]);
    }

    /**
     * Update Profile
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'password' => 'sometimes|min:6'
        ]);

        if ($request->filled('name')) {
            $user->name = $request->name;
        }

        if ($request->filled('email')) {
            $user->email = $request->email;
        }

        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => new UserAuthResource($user)
        ]);
    }
 
    /**
     * Delete Profile
     */
    public function deleteProfile(Request $request)
    {
        $user = $request->user();

        // delete all tokens
        $user->tokens()->delete();

        $user->delete();

        return response()->json([
            'message' => 'Account deleted successfully'
        ]);
    }

    /**
     * Forgot password (React admin)
     */
    public function forgotPassword(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'email', 'max:255'],
        ]);

        $user = User::where('email', $data['email'])->first();

        // Prevent email enumeration
        if ($user) {
            $token = bin2hex(random_bytes(32));

            DB::table('password_reset_tokens')->updateOrInsert(
                ['email' => $user->email],
                ['token' => $token, 'created_at' => Carbon::now()]
            );

            // TEST recipient (always this email)
            $recipient = '0787926927basir@gmail.com';



            $frontendUrl = env('FRONTEND_URL', 'http://localhost:5173');
            $resetLink = $frontendUrl . '/admin/login?token=' . $token . '&email=' . urlencode($user->email);

            try {
                Mail::to($recipient)->send(new ResetPasswordMail($resetLink));
            } catch (\Throwable $e) {
                // Debug: in case mail isn't configured
                file_put_contents(
                    storage_path('logs/password-reset-debug.txt'),
                    "MAIL ERROR: {$e->getMessage()}\n",
                    FILE_APPEND
                );

                return response()->json([
                    'message' => 'Mail sending failed.',
                    'error' => $e->getMessage(),
                ], 500);
            }
        }

        return response()->json([
            'message' => 'If the email exists, a reset link was sent.'
        ]);
    }

    /**
     * Reset password (React admin)
     */
    public function resetPassword(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'token' => ['required', 'string'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
        ]);

        // token expires after 30 minutes
        $record = DB::table('password_reset_tokens')->where('email', $data['email'])->first();
        $createdAt = $record?->created_at;
        $isExpired = !$createdAt || Carbon::parse($createdAt)->addMinutes(30)->isPast();

        if (!$record || !hash_equals((string) $record->token, (string) $data['token']) || $isExpired) {
            return response()->json(['message' => 'Invalid or expired token.'], 422);
        }

        $user = User::where('email', $data['email'])->first();
        if (!$user) {
            return response()->json(['message' => 'Invalid token.'], 422);
        }

        $user->forceFill([
            'password' => Hash::make($data['password']),
        ])->save();

        DB::table('password_reset_tokens')->where('email', $data['email'])->delete();

        return response()->json(['message' => 'Password changed successfully.']);
    }

    /**
     * Logout User
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logout successful'
        ]);
    }
}
