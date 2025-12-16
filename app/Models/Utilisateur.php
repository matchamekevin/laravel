<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;
use App\Notifications\CustomResetPasswordNotification;
use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;

class Utilisateur extends Authenticatable implements FilamentUser
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $table = 'utilisateurs';
    protected $primaryKey = 'id_utilisateur';

    protected $fillable = [
        'nom',
        'prenom',
        'email',
        'telephone',
        'mot_de_passe',
        'role',
        'is_admin',
        'statut',
        'two_factor_code',
        'two_factor_expires_at',
        'id_pays',
        'remember_token',
    ];

    protected $hidden = [
        'mot_de_passe',
        'remember_token',
        'two_factor_code',
        'two_factor_expires_at',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'is_admin' => 'boolean',
        'statut' => 'boolean',
        'two_factor_expires_at' => 'datetime',
    ];

    /**
     * Authentification : mot de passe personnalisé
     */
    public function getAuthPassword(): string
    {
        return $this->mot_de_passe;
    }

    public function setMotDePasseAttribute($value): void
    {
        if (!empty($value)) {
            $this->attributes['mot_de_passe'] = Hash::make($value);
        }
    }

    /**
     * Notifications de reset password
     */
    public function sendPasswordResetNotification($token, $url = null): void
    {
        $this->notify(new CustomResetPasswordNotification($token, $url));
    }

    /**
     * Gestion du 2FA
     */
    public function generateTwoFactorCode(): void
    {
        $this->two_factor_code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $this->two_factor_expires_at = Carbon::now()->addMinutes(10);
        $this->save();
    }

    public function resetTwoFactorCode(): void
    {
        $this->two_factor_code = null;
        $this->two_factor_expires_at = null;
        $this->save();
    }

    /**
     * Relation avec Pays
     */
    public function pays()
    {
        return $this->belongsTo(Pays::class, 'id_pays', 'id_pays');
    }

    /**
     * Autorisation Filament - Méthode requise par FilamentUser
     */
    public function canAccessPanel(Panel $panel): bool
    {
        return $this->is_admin === true && $this->statut === true;
    }

    /**
     * Ancienne méthode (gardée pour compatibilité)
     */
    public function canAccessFilament(): bool
    {
        return $this->canAccessPanel(Panel::make());
    }

    /**
     * Nom affiché dans Filament - CORRIGÉ
     */
    public function getFilamentName(): string
    {
        // Construire le nom complet
        $fullName = trim(($this->prenom ?? '') . ' ' . ($this->nom ?? ''));
        
        // Si le nom complet n'est pas vide, le retourner
        if (!empty($fullName)) {
            return $fullName;
        }
        
        // Sinon, retourner l'email ou un fallback
        return $this->email ?? 'Utilisateur #' . $this->id_utilisateur;
    }

    /**
     * Alias pour la compatibilité avec d'autres parties du code
     */
    public function getUserName(): string
    {
        return $this->getFilamentName();
    }

    /**
     * Attribut virtuel 'name' pour la compatibilité Laravel standard
     */
    public function getNameAttribute(): string
    {
        return $this->getFilamentName();
    }
}