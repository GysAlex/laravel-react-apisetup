<?php

namespace App\Http\Controllers\Socialite;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class ProviderCallbackController extends Controller
{
    public function callback(Request $request)
    {
        $valideProviders = ['facebook', 'google', 'linkedin-openid'];

        if (!in_array($request->provider, $valideProviders)) {
            $errorMessage = "Fournisseur non valide.";
            return redirect(env('FRONTEND_URL') .'?error=' . urlencode($errorMessage));
        }

        try {
            $providedUser = Socialite::driver($request->provider)->user();
        } catch (\Exception $e) {
            $errorMessage = "Échec de l'authentification via le fournisseur.";
            return redirect(env('FRONTEND_URL') . '?error=' . urlencode($errorMessage));
        }

        // 1. Récupération et validation de l'E-mail (Contrôle crucial)
        $email = $providedUser->getEmail();

        if (empty($email)) {
            $errorMessage = "L'email n'a pas été fourni par le fournisseur. Impossible de se connecter/s'inscrire.";
            return redirect(env('FRONTEND_URL') . '?error=' . urlencode($errorMessage));
        }

        // 2. Tenter de trouver l'utilisateur par E-mail
        $existingUser = User::where('email', $email)->first();

        if ($existingUser) {
            // --- SCÉNARIO DE FUSION / LIEN DE COMPTE (Login classique) ---

            // Mettre à jour l'utilisateur existant pour lier l'ID du fournisseur.
            // Cela permet à l'utilisateur de se connecter via Socialite la prochaine fois.
            $existingUser->update([
                'provider_id' => $providedUser->getId(),
                'provider_name' => $request->provider,
                // Mettre à jour le jeton et l'avatar si nécessaire
                'provider_token' => $providedUser->token,
                'profile_image' => $providedUser->getAvatar(),
                'email_verified_at' => now(),
            ]);

            $user = $existingUser; // Utiliser l'utilisateur trouvé

        } else {
            // --- SCÉNARIO DE CRÉATION DE NOUVEAU COMPTE (Register) ---

            // Si l'e-mail n'existe pas, procéder à la création en utilisant les IDs du fournisseur.
            // Note: Dans ce scénario, nous nous basons sur l'ID du provider au cas où un autre
            // provider donnerait le même email (bien que peu probable).
            $user = User::create([
                'provider_id' => $providedUser->getId(),
                'provider_name' => $request->provider,
                'name' => $providedUser->getName(),
                'email' => $email,
                'provider_token' => $providedUser->token,
                'provider_refresh_token' => $providedUser->refreshToken,
                'profile_image' => $providedUser->getAvatar(),
                'email_verified_at' => now(),
            ]);
        }

        Auth::login($user);
        session()->regenerate();

        return redirect(env('FRONTEND_URL') . '/dashboard?success='.urlencode('Bienvenue '.$user->name));
    }
}
