<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Notification
 * Notification envoyée à un utilisateur.
 *
 * @property int $id_notification
 * @property string $message
 * @property string $type
 * @property \DateTime $date
 * @property int $id_utilisateur
 */
class Notification extends Model
{
    use HasFactory;

    protected $table = 'notifications';
    protected $primaryKey = 'id_notification';
    public $timestamps = false;

    protected $fillable = [
        'message',
        'type',
        'date',
        'id_utilisateur',
    ];

    /** Relations */
    public function utilisateur()
    {
        return $this->belongsTo(Utilisateur::class, 'id_utilisateur');
    }
}
