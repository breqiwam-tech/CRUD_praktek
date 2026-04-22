<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::all();
        return view('product', compact('products'));
    }

    public function create()
    {
        return view('create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'halaman_buku' => 'required|integer|min:1',
            'judul' => 'required|string|max:255',
            'nama_penerbit' => 'required|string|max:255',
            'tahun_penerbit' => 'required|integer|digits:4',
        ]);

        Product::create($request->only([
            'halaman_buku',
            'judul',
            'nama_penerbit',
            'tahun_penerbit'
        ]));

        return redirect()->route('product.index')
                         ->with('success', 'Buku berhasil ditambahkan');
    }

    public function show(Product $product)
    {
        return view('product', ['products' => [$product]]);
    }

    public function edit(Product $product)
    {
        return view('edit', compact('product'));
    }

    public function update(Request $request, Product $product)
    {
        $request->validate([
            'halaman_buku' => 'required|integer|min:1',
            'judul' => 'required|string|max:255',
            'nama_penerbit' => 'required|string|max:255',
            'tahun_penerbit' => 'required|integer|digits:4',
        ]);

        $product->update($request->only([
            'halaman_buku',
            'judul',
            'nama_penerbit',
            'tahun_penerbit'
        ]));

        return redirect()->route('product.index')
                         ->with('success', 'Buku berhasil diupdate');
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return redirect()->route('product.index')
                         ->with('success', 'Buku berhasil dihapus');
    }
}