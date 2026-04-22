<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $table = 'products';

    protected $primaryKey = 'id_buku';

    public $incrementing = true;

    protected $keyType = 'int';

    protected $guarded = [];
}