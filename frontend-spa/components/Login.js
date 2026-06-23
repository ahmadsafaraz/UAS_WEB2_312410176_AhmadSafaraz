const Login = {
    template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center px-4">
        <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
            <div class="text-center mb-6">
                <span class="text-5xl">📦</span>
                <h2 class="text-2xl font-bold text-gray-800 mt-2">E-Inventory</h2>
                <p class="text-gray-500 text-sm">Masuk ke panel administrator</p>
            </div>

            <div v-if="error" class="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 mb-4 text-sm">
                {{ error }}
            </div>

            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input v-model="email" type="email" placeholder="admin@inventory.com"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        @keyup.enter="login" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input v-model="password" type="password" placeholder="••••••••"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        @keyup.enter="login" />
                </div>
                <button @click="login" :disabled="loading"
                    class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-50">
                    {{ loading ? 'Memproses...' : 'Login' }}
                </button>
            </div>

            <div class="text-center mt-4">
                <router-link to="/" class="text-sm text-blue-600 hover:underline">← Kembali ke Beranda</router-link>
            </div>
        </div>
    </div>
    `,
    data() {
        return { email: '', password: '', error: '', loading: false }
    },
    methods: {
        async login() {
            this.error = '';
            this.loading = true;
            try {
                const res = await axios.post('http://localhost/backend-api/public/auth/login', {
                    email: this.email,
                    password: this.password
                });
                localStorage.setItem('token', res.data.data.token);
                localStorage.setItem('nama', res.data.data.nama);
                localStorage.setItem('isLoggedIn', 'true');
                this.$router.push('/dashboard');
            } catch (e) {
                this.error = e.response?.data?.message || 'Login gagal. Periksa email dan password.';
            } finally {
                this.loading = false;
            }
        }
    }
};