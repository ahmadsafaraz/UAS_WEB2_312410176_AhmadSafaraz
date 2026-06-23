const Dashboard = {
    template: `
    <div class="p-6">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="bg-white rounded-xl shadow p-6 flex items-center gap-4">
                <div class="bg-blue-100 text-blue-600 rounded-full p-4 text-2xl">📦</div>
                <div>
                    <div class="text-3xl font-bold text-blue-600">{{ stats.barang }}</div>
                    <div class="text-gray-500">Total Barang</div>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow p-6 flex items-center gap-4">
                <div class="bg-green-100 text-green-600 rounded-full p-4 text-2xl">🏷️</div>
                <div>
                    <div class="text-3xl font-bold text-green-600">{{ stats.kategori }}</div>
                    <div class="text-gray-500">Kategori</div>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow p-6 flex items-center gap-4">
                <div class="bg-purple-100 text-purple-600 rounded-full p-4 text-2xl">🚚</div>
                <div>
                    <div class="text-3xl font-bold text-purple-600">{{ stats.supplier }}</div>
                    <div class="text-gray-500">Supplier</div>
                </div>
            </div>
        </div>

        <div class="bg-white rounded-xl shadow p-6">
            <h3 class="text-lg font-semibold text-gray-700 mb-4">Selamat Datang, {{ nama }}! 👋</h3>
            <p class="text-gray-500">Gunakan menu di sidebar untuk mengelola data inventaris.</p>
        </div>
    </div>
    `,
    data() {
        return {
            stats: { barang: 0, kategori: 0, supplier: 0 },
            nama: localStorage.getItem('nama') || 'Admin'
        }
    },
    async mounted() {
        try {
            const token = localStorage.getItem('token');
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