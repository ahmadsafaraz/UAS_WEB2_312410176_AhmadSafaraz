const Home = {
    template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800">
        <!-- Navbar -->
        <nav class="bg-white shadow px-6 py-4 flex justify-between items-center">
            <div class="flex items-center gap-2">
                <span class="text-2xl">📦</span>
                <span class="text-xl font-bold text-blue-700">E-Inventory</span>
            </div>
            <router-link to="/login"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Login Admin
            </router-link>
        </nav>

        <!-- Hero -->
        <div class="flex flex-col items-center justify-center text-center py-24 px-4">
            <h1 class="text-5xl font-bold text-white mb-4">Sistem Manajemen Inventaris</h1>
            <p class="text-blue-100 text-lg mb-8 max-w-xl">
                Kelola barang, kategori, dan supplier dengan mudah dan efisien.
            </p>
            <router-link to="/login"
                class="bg-white text-blue-700 font-semibold px-8 py-3 rounded-full shadow hover:shadow-lg transition">
                Mulai Sekarang →
            </router-link>
        </div>

        <!-- Stats -->
        <div class="max-w-4xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white rounded-xl p-6 text-center shadow">
                <div class="text-4xl font-bold text-blue-600">{{ stats.barang }}</div>
                <div class="text-gray-500 mt-1">Total Barang</div>
            </div>
            <div class="bg-white rounded-xl p-6 text-center shadow">
                <div class="text-4xl font-bold text-green-600">{{ stats.kategori }}</div>
                <div class="text-gray-500 mt-1">Kategori</div>
            </div>
            <div class="bg-white rounded-xl p-6 text-center shadow">
                <div class="text-4xl font-bold text-purple-600">{{ stats.supplier }}</div>
                <div class="text-gray-500 mt-1">Supplier</div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            stats: { barang: 0, kategori: 0, supplier: 0 }
        }
    },
    async mounted() {
       const token = localStorage.getItem('token');
        if (!token) return; // skip kalau belum login
        try {
            const headers = { Authorization: `Bearer ${token}` };
            const [b, k, s] = await Promise.all([
                axios.get('http://localhost/backend-api/public/barang', { headers }),
                axios.get('http://localhost/backend-api/public/kategori', { headers }),
                axios.get('http://localhost/backend-api/public/supplier', { headers }),
            ]);
            this.stats.barang   = b.data.data.length;
            this.stats.kategori = k.data.data.length;
            this.stats.supplier = s.data.data.length;
        } catch (e) {}
    }
};