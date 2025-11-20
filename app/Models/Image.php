<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Image
 * Représente une image liée à un produit, une formation ou un blog.
 */
class Image extends Model
{
    use HasFactory;

    protected $table = 'images';
    protected $primaryKey = 'id_image';
    public $timestamps = false;

    protected $fillable = [
        'url',
        'imageable_type',
        'imageable_id',
    ];

    /** Relation polymorphique */
    public function imageable()
    {
        return $this->morphTo();
    }
}
