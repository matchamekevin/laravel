<?php

namespace App\Models;

/**
 * @method \Laravel\Sanctum\PersonalAccessToken tokens()
 */

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Carbon\Carbon;

/**
 * Modèle représentant un utilisateur du système.
 *
 * @property int $id_utilisateur
 * @property string $nom
 * @property string $prenom
 * @property string $email
 * @property string $telephone
 * @property string $mot_de_passe
 * @property string $role
 * @property bool $is_admin
 * @property string|null $two_factor_code
 * @property \Illuminate\Support\Carbon|null $two_factor_expires_at
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 *
 * @method \Laravel\Sanctum\NewAccessToken createToken(string $name, array $abilities = ['*'])
 * @method \Illuminate\Database\Eloquent\Relations\HasMany tokens()
 */
class Utilisateur extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    // Nom de la table personnalisée
    protected $table = 'utilisateurs';

    // Clé primaire personnalisée
    protected $primaryKey = 'id_utilisateur';

    /**
     * Champs autorisés à l'insertion en masse.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'nom',
        'prenom',
        'email',
        'telephone',
        'mot_de_passe',
        'role',        // admin, client, manager, editor
        'is_admin',
        'statut',
        'two_factor_code',
        'two_factor_expires_at',
    ];

    /**
     * Champs masqués dans les réponses JSON.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'mot_de_passe',
        'remember_token',
        'two_factor_code',
        'two_factor_expires_at',
    ];

    /**
     * Casts automatiques des attributs.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'mot_de_passe' => 'hashed',
            'is_admin' => 'boolean',
            'two_factor_expires_at' => 'datetime',
        ];
    }

    /**
     * Indique à Laravel que le champ du mot de passe est 'mot_de_passe'.
     *
     * @return string
     */
    public function getAuthPassword(): string
    {
        return $this->mot_de_passe;
    }

    /**
     * Mutator pour uniformiser le champ mot_de_passe.
     * Permet d'utiliser 'password' côté API tout en stockant 'mot_de_passe'.
     */
    public function setPasswordAttribute($value): void
    {
        $this->attributes['mot_de_passe'] = Hash::make($value);
    }

    /**
     * Génère un code 2FA temporaire et le stocke.
     *
     * @return void
     */
    public function generateTwoFactorCode(): void
    {
        $this->two_factor_code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $this->two_factor_expires_at = Carbon::now()->addMinutes(10);
        $this->save();
    }

    /**
     * Réinitialise le code 2FA après validation ou expiration.
     *
     * @return void
     */
    public function resetTwoFactorCode(): void
    {
        $this->two_factor_code = null;
        $this->two_factor_expires_at = null;
        $this->save();
    }
}