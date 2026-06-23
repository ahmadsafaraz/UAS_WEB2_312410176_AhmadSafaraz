const Supplier = {
    template: `
    <div class="p-6">
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-800">Manajemen Supplier</h2>
            <button @click="openModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                + Tambah Supplier
            </button>
        </div>

        <div class="bg-white rounded-xl shadow overflow-hidden">
            <table class="w-full text-sm">
                <thead class="bg-purple-600 text-white">
                    <tr>
                        <th class="px-4 py-3 text-left">No</th>
                        <th class="px-4 py-3 text-left">Nama Supplier</th>
                        <th class="px-4 py-3 text-left">Alamat</th>
                        <th class="px-4 py-3 text-left">Telepon</th>
                        <th class="px-4 py-3 text-center">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-if="list.length === 0">
                        <td colspan="5" class="text-center py-8 text-gray-400">Belum ada data supplier</td>
                    </tr>
                    <tr v-for="(item, i) in list" :key="item.id" class="border-b hover:bg-gray-50">
                        <td class="px-4 py-3">{{ i + 1 }}</td>
                        <td class="px-4 py-3 font-medium">{{ item.nama_supplier }}</td>
                        <td class="px-4 py-3 text-gray-500">{{ item.alamat || '-' }}</td>
                        <td class="px-4 py-3">{{ item.telepon || '-' }}</td>
                        <td class="px-4 py-3 text-center space-x-2">
                            <button @click="openModal(item)" class="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-xs">Edit</button>
                            <button @click="hapus(item.id)" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs">Hapus</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div v-if="modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
                <h3 class="text-lg font-bold text-gray-800 mb-4">{{ form.id ? 'Edit' : 'Tambah' }} Supplier</h3>
                <div class="space-y-3">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nama Supplier</label>
                        <input v-model="form.nama_supplier" type="text" placeholder="Nama supplier"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
                        <textarea v-model="form.alamat" placeholder="Alamat supplier"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" rows="2"></textarea>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Telepon</label>
                        <input v-model="form.telepon" type="text" placeholder="08xx-xxxx-xxxx"
                            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    </div>
                </div>
                <div class="flex justify-end gap-2 mt-4">
                    <button @click="modal = false" class="px-4 py-2 border rounded-lg hover:bg-gray-50">Batal</button>
                    <button @click="simpan" class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Simpan</button>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return { list: [], modal: false, form: { id: null, nama_supplier: '', alamat: '', telepon: '' } }
    },
    mounted() { this.load(); },
    methods: {
        headers() { return { Authorization: `Bearer ${localStorage.getItem('token')}` }; },
        async load() {
            const res = await axios.get('http://localhost/backend-api/public/supplier', { headers: this.headers() });
            this.list = res.data.data;
        },
        openModal(item = null) {
            this.form = item ? { ...item } : { id: null, nama_supplier: '', alamat: '', telepon: '' };
            this.modal = true;
        },
        async simpan() {
            try {
                if (this.form.id) {
                    await axios.put(`http://localhost/backend-api/public/supplier/${this.form.id}`, this.form, { headers: this.headers() });
                } else {
                    await axios.post('http://localhost/backend-api/public/supplier', this.form, { headers: this.headers() });
                }
                this.modal = false;
                this.load();
            } catch (e) { alert('Gagal menyimpan!'); }
        },
        async hapus(id) {
            if (!confirm('Yakin hapus supplier ini?')) return;
            await axios.delete(`http://localhost/backend-api/public/supplier/${id}`, { headers: this.headers() });
            this.load();
        }
    }
};