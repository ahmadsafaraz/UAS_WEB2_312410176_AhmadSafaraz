const Barang = {
    template: `
    <div class="p-6">
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Manajemen Barang</h2>
            <button @click="openModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                + Tambah Barang
            </button>
        </div>

        <div class="bg-white rounded-xl shadow overflow-hidden">
            <table class="w-full text-sm">
                <thead class="bg-green-600 text-white">
                    <tr>
                        <th class="px-4 py-3 text-left">No</th>
                        <th class="px-4 py-3 text-left">Kode</th>
                        <th class="px-4 py-3 text-left">Nama Barang</th>
                        <th class="px-4 py-3 text-left">Kategori</th>
                        <th class="px-4 py-3 text-left">Supplier</th>
                        <th class="px-4 py-3 text-right">Stok</th>
                        <th class="px-4 py-3 text-right">Harga</th>
                        <th class="px-4 py-3 text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-if="list.length === 0">
                        <td colspan="8" class="text-center py-8 text-gray-400">Belum ada data barang</td>
                    </tr>
                    <tr v-for="(item, i) in list" :key="item.id" class="border-b hover:bg-gray-50">
                        <td class="px-4 py-3">{{ i + 1 }}</td>
                        <td class="px-4 py-3 font-mono text-xs">{{ item.kode_barang }}</td>
                        <td class="px-4 py-3 font-medium">{{ item.nama_barang }}</td>
                        <td class="px-4 py-3 text-gray-500">{{ item.nama_kategori || '-' }}</td>
                        <td class="px-4 py-3 text-gray-500">{{ item.nama_supplier || '-' }}</td>
                        <td class="px-4 py-3 text-right">
                            <span :class="item.stok < 5 ? 'text-red-600 font-bold' : 'text-gray-700'">{{ item.stok }}</span>
                        </td>
                        <td class="px-4 py-3 text-right">Rp {{ formatRupiah(item.harga) }}</td>
                        <td class="px-4 py-3 text-center space-x-2">
                            <button @click="openModal(item)" class="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-xs">Edit</button>
                            <button @click="hapus(item.id)" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs">Hapus</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div v-if="modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
                <h3 class="text-lg font-bold text-gray-800 mb-4">{{ form.id ? 'Edit' : 'Tambah' }} Barang</h3>
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Kode Barang</label>
                        <input v-model="form.kode_barang" type="text" placeholder="BRG001"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nama Barang</label>
                        <input v-model="form.nama_barang" type="text" placeholder="Nama barang"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Stok</label>
                        <input v-model="form.stok" type="number" placeholder="0"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Harga</label>
                        <input v-model="form.harga" type="number" placeholder="0"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                        <select v-model="form.id_kategori"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="">-- Pilih Kategori --</option>
                            <option v-for="k in kategoris" :key="k.id" :value="k.id">{{ k.nama_kategori }}</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
                        <select v-model="form.id_supplier"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="">-- Pilih Supplier --</option>
                            <option v-for="s in suppliers" :key="s.id" :value="s.id">{{ s.nama_supplier }}</option>
                        </select>
                    </div>
                </div>
                <div class="flex justify-end gap-2 mt-4">
                    <button @click="modal = false" class="px-4 py-2 border rounded-lg hover:bg-gray-50">Batal</button>
                    <button @click="simpan" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Simpan</button>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            list: [], modal: false, kategoris: [], suppliers: [],
            form: { id: null, kode_barang: '', nama_barang: '', stok: 0, harga: 0, id_kategori: '', id_supplier: '' }
        }
    },
    mounted() { this.load(); },
    methods: {
        headers() { return { Authorization: `Bearer ${localStorage.getItem('token')}` }; },
        formatRupiah(n) { return Number(n).toLocaleString('id-ID'); },
        async load() {
            const [b, k, s] = await Promise.all([
                axios.get('http://localhost/backend-api/public/barang', { headers: this.headers() }),
                axios.get('http://localhost/backend-api/public/kategori', { headers: this.headers() }),
                axios.get('http://localhost/backend-api/public/supplier', { headers: this.headers() }),
            ]);
            this.list      = b.data.data;
            this.kategoris = k.data.data;
            this.suppliers = s.data.data;
        },
        openModal(item = null) {
            this.form = item ? { ...item } : { id: null, kode_barang: '', nama_barang: '', stok: 0, harga: 0, id_kategori: '', id_supplier: '' };
            this.modal = true;
        },
        async simpan() {
            try {
                if (this.form.id) {
                    await axios.put(`http://localhost/backend-api/public/barang/${this.form.id}`, this.form, { headers: this.headers() });
                } else {
                    await axios.post('http://localhost/backend-api/public/barang', this.form, { headers: this.headers() });
                }
                this.modal = false;
                this.load();
            } catch (e) { alert('Gagal menyimpan!'); }
        },
        async hapus(id) {
            if (!confirm('Yakin hapus barang ini?')) return;
            await axios.delete(`http://localhost/backend-api/public/barang/${id}`, { headers: this.headers() });
            this.load();
        }
    }
};