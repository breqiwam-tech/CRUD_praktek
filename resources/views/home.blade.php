@extends('components.navbar')

@section('component')
<div class="relative overflow-hidden">
    <!-- Hero Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 text-center lg:pt-32">
        <h1 class="mx-auto max-w-4xl font-display text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl">
            Kelola Koleksi Buku Anda dengan 
            <span class="relative whitespace-nowrap text-blue-600">
                <svg aria-hidden="true" viewBox="0 0 418 42" class="absolute left-0 top-2/3 h-[0.58em] w-full fill-blue-300/70" preserveAspectRatio="none">
                    <path d="M37.5 27.25c110-1 230-1.5 342-1.5 11.17 0 20.83.5 22.5 1.5s-4.33 3-15.5 3c-112 0-232 .5-342 1.5-11.17 0-20.83-.5-22.5-1.5s4.33-3 15.5-3Z"></path>
                </svg>
                <span class="relative">LibriCloud</span>
            </span>
        </h1>
        <p class="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
            Platform modern untuk manajemen perpustakaan pribadi Anda. Simpan, edit, dan pantau daftar buku favorit Anda dengan antarmuka yang bersih dan intuitif.
        </p>
        <div class="mt-10 flex justify-center gap-x-6">
            <a class="group inline-flex items-center justify-center rounded-full py-3 px-6 text-sm font-semibold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 bg-blue-600 text-white hover:bg-blue-700 hover:text-slate-100 active:bg-blue-800 active:text-blue-100 focus-visible:outline-blue-600 transition-all duration-200 shadow-lg shadow-blue-200" href="{{ route('product.index') }}">
                Mulai Sekarang
                <svg class="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                </svg>
            </a>
            <a class="group inline-flex ring-1 ring-slate-200 items-center justify-center rounded-full py-3 px-6 text-sm font-semibold focus:outline-none hover:ring-slate-300 hover:bg-slate-50 text-slate-700 active:bg-slate-100 active:text-slate-600 transition-all duration-200" href="#features">
                Pelajari Lebih Lanjut
            </a>
        </div>
    </div>

    <!-- Stats Section -->
    <div id="features" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <div class="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                    </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Mudah Digunakan</h3>
                <p class="text-gray-600 leading-relaxed">Antarmuka yang dirancang khusus untuk kemudahan navigasi dan pengelolaan data buku.</p>
            </div>
            <div class="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Performa Cepat</h3>
                <p class="text-gray-600 leading-relaxed">Akses data buku Anda secara instan tanpa hambatan dengan optimasi Laravel terbaru.</p>
            </div>
            <div class="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.040L3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622l-1.382-3.040z"></path>
                    </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Aman & Terpercaya</h3>
                <p class="text-gray-600 leading-relaxed">Data Anda tersimpan dengan aman menggunakan sistem database yang terstruktur.</p>
            </div>
        </div>
    </div>
</div>
@endsection
