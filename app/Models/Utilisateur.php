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

class Utilisateur extends Authenticatable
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
        'id_pays' // ✅ ajout du champ pays
    ];

    protected $hidden = [
        'mot_de_passe',
        'remember_token',
        'two_factor_code',
        'two_factor_expires_at',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'is_admin' => 'boolean',
            'two_factor_expires_at' => 'datetime',
        ];
    }

    /**
     * ✅ Indique à Laravel que le champ d'authentification est "mot_de_passe"
     */
    public function getAuthPassword(): string
    {
        return $this->mot_de_passe;
    }

    /**
     * ✅ Mutator correct pour hasher "mot_de_passe"
     */
    public function setMotDePasseAttribute($value): void
    {
        $this->attributes['mot_de_passe'] = Hash::make($value);
    }

    /**
     * ✅ Notification personnalisée pour reset password
     */
    public function sendPasswordResetNotification($token, $url = null)
    {
        $this->notify(new CustomResetPasswordNotification($token, $url));
    }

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

    /** ✅ Relation avec la table pays */
    public function pays()
    {
        return $this->belongsTo(Pays::class, 'id_pays', 'id_pays');
    }
}