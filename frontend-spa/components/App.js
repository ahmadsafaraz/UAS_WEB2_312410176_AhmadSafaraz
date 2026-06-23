// =====================
// AXIOS INTERCEPTORS
// =====================
axios.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

axios.interceptors.response.use(
    res => res,
    err => {
        if (err.response?.status === 401) {
            const currentPath = router.currentRoute.value.path;
            // Hanya redirect kalau bukan di halaman publik
            if (currentPath !== '/' && currentPath !== '/login') {
                localStorage.clear();
                alert('Sesi habis! Silakan login kembali.');
                router.push('/login');
            }
        }
        return Promise.reject(err);
    }
);

// =====================
// ROUTER
// =====================
const routes = [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    {
        path: '/dashboard',
        component: {
            template: `
            <div class="flex min-h-screen bg-gray-100">
                <!-- Sidebar -->
                <aside class="w-64 bg-white shadow-md flex flex-col">
                    <div class="px-6 py-5 border-b flex items-center gap-2">
                        <span class="text-2xl">📦</span>
                        <span class="font-bold text-blue-700 text-lg">E-Inventory</span>
                    </div>
                    <nav class="flex-1 px-4 py-4 space-y-1">
                        <router-link to="/dashboard"
                            class="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
                            active-class="bg-blue-100 text-blue-700 font-semibold">
                            🏠 Dashboard
                        </router-link>
                        <router-link to="/dashboard/kategori"
                            class="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
                            active-class="bg-blue-100 text-blue-700 font-semibold">
                            🏷️ Kategori
                        </router-link>
                        <router-link to="/dashboard/supplier"
                            class="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
                            active-class="bg-blue-100 text-blue-700 font-semibold">
                            🚚 Supplier
                        </router-link>
                        <router-link to="/dashboard/barang"
                            class="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
                            active-class="bg-blue-100 text-blue-700 font-semibold">
                            📦 Barang
                        </router-link>
                    </nav>
                    <div class="px-4 py-4 border-t">
                        <button @click="logout"
                            class="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition text-sm">
                            🚪 Logout
                        </button>
                    </div>
                </aside>

                <!-- Main Content -->
                <main class="flex-1 overflow-auto">
                    <header class="bg-white shadow px-6 py-4 flex justify-between items-center">
                        <span class="text-gray-600 text-sm">Selamat datang, <strong>{{ nama }}</strong></span>
                        <span class="text-xs text-gray-400">E-Inventory System</span>
                    </header>
                    <router-view></router-view>
                </main>
            </div>
            `,
            data() { return { nama: localStorage.getItem('nama') || 'Admin' } },
            methods: {
                logout() {
                    axios.post('http://localhost/backend-api/public/auth/logout');
                    localStorage.clear();
                    this.$router.push('/login');
                }
            }
        },
        meta: { requiresAuth: true },
        children: [
            { path: '', component: Dashboard },
            { path: 'kategori', component: Kategori },
            { path: 'supplier', component: Supplier },
            { path: 'barang', component: Barang },
        ]
    }
];

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes
});

// =====================
// NAVIGATION GUARD
// =====================
router.beforeEach((to, from, next) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (to.meta.requiresAuth && !isLoggedIn) {
        next('/login');
    } else {
        next();
    }
});

// =====================
// VUE APP
// =====================
const app = Vue.createApp({ template: '<router-view />' });
app.use(router);
app.mount('#app');