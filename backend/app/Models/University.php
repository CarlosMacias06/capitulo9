<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class University extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'evaluated',
        'risk_rate',
        'students_in_alert',
        'auc',
        'is_baseline'
    ];
}
