<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('products')->insert([
            [
                'halaman_buku'=> 10000,
                'judul' => 'Hitam dan Lembab',
                'nama_penerbit' => 'Muklis',
                'tahun_penerbit' => 2013,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}