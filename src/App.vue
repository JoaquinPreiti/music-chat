<template>
    <header>
        <nav class="bg-pink-800 p-4 shadow lg:block hidden">
            <div class="container mx-auto flex items-center justify-between">
                <!-- Menu comun -->
                <div class="justify-center lg:flex-none">
                    <router-link to="/">
                        <img src="/img/logo.svg" alt="FABO Logo" class="w-32 h-auto" />
                    </router-link>
                </div>
                <div class="flex space-x-6 lg:flex-none">
                    <router-link to="/home"
                        class="font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Home</router-link>
                    <router-link v-if="!isLoggedIn" to="/about-us"
                        class=" font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Sobre
                        Nosotros</router-link>
                    <router-link v-if="!isLoggedIn" to="/contact"
                        class="font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Contactanos</router-link>
                    <router-link v-if="isLoggedIn" to="/"
                        class="font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Publicaciones</router-link>
                    <router-link v-if="isLoggedIn" to="/public-chat"
                        class=" font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Chat</router-link>
                </div>

                <div class="flex space-x-6 items-center">
                    <span v-if="isLoggedIn" @click="logout"
                        class="text-white hover:text-indigo-400 cursor-pointer hover:scale-105 transition font-medium">Cerrar
                        Sesión</span>
                    <router-link v-if="isLoggedIn" to="/profile"
                        class="flex items-center justify-center w-12 h-12 rounded bg-white text-pink-800 hover:bg-indigo-400 hover:text-white transition">
                        <img v-if="fotoPerfil" :src="fotoPerfil" alt="Foto de perfil"
                            class="rounded w-10 h-10 object-cover" />
                        <i v-else class="fa-solid fa-user fa-lg"></i>
                    </router-link>

                    <router-link v-if="!isLoggedIn" to="/login"
                        class=" font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Iniciar
                        sesión</router-link>
                    <router-link v-if="!isLoggedIn" to="/register"
                        class=" font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Registro</router-link>
                </div>
            </div>
        </nav>
        <!-- Menu hamburguesa -->
        <div class="lg:hidden">
            <nav class="bg-pink-800 p-4 shadow">
                <div class="container mx-auto flex items-center justify-between">
                    <div class="flex justify-center w-full">
                        <router-link to="/">
                            <img src="/img/logo.svg" alt="Logo" class="w-32 h-auto" />
                        </router-link>
                    </div>
                    <button @click="openMenu = !openMenu" class="text-black lg:hidden focus:outline-none">
                        <i v-if="!openMenu" class="fa-regular fa-circle-down"></i>
                        <i v-else class="fa-regular fa-circle-up"></i>
                    </button>
                </div>
            </nav>
            <div v-if="openMenu" class="bg-pink-800">
                <ul class="flex flex-col items-end mr-3 pb-3 space-y-2 pl-4">
                    <li>
                        <router-link to="/home"
                            class="font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Home</router-link>
                    </li>
                    <li>
                        <router-link to="/about-us"
                            class=" font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Sobre
                            Nosotros</router-link>
                    </li>
                    <li>
                        <router-link v-if="isLoggedIn" to="/"
                            class="font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Publicaciones</router-link>
                    </li>
                    <li v-if="isLoggedIn">
                        <router-link v-if="isLoggedIn" to="/public-chat"
                            class=" font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Chat</router-link>
                    </li>
                    <li v-if="isLoggedIn">
                        <router-link to="/profile"
                            class="flex items-center justify-center w-12 h-12 rounded bg-white text-pink-800 hover:bg-indigo-400 hover:text-white transition">
                            <img v-if="fotoPerfil" :src="fotoPerfil" alt="Foto de perfil"
                                class="rounded w-10 h-10 object-cover" />
                            <i v-else class="fa-solid fa-user fa-lg"></i>
                        </router-link>
                    </li>
                    <li v-if="!isLoggedIn">
                        <router-link to="/login"
                            class="font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Iniciar
                            Sesión</router-link>
                    </li>
                    <li v-if="!isLoggedIn">
                        <router-link to="/register"
                            class="font-medium text-white hover:text-indigo-400 hover:scale-110 transition cursor-pointer">Registro</router-link>
                    </li>
                    <li v-if="isLoggedIn" @click="logout"><span v-if="isLoggedIn" @click="logout"
                            class="text-white hover:text-indigo-400 cursor-pointer hover:scale-105 transition font-medium">Cerrar
                            Sesión</span></li>
                </ul>
            </div>
        </div>
    </header>

    <main class="container mx-auto mt-6 mb-6">
        <router-view />
    </main>

    <footer class="bg-gray-800 text-gray-200 py-8">
        <div class="container mx-auto flex flex-col lg:flex-row justify-between items-center lg:items-start">
            <!-- Sección de logo y descripción -->
            <div class="mb-6 lg:mb-0 text-center lg:text-left lg:w-1/3">
                <router-link to="/">
                    <img src="/img/logo.svg" alt="Music-Chat Logo" class="w-32 h-auto mx-auto lg:mx-0" />
                </router-link>
                <p class="mt-4 text-sm text-gray-400">
                    &copy; 2024 Music-Chat. Tu espacio para compartir tus canciones favoritas, descubrir nuevos géneros
                    musicales y conectar con otros apasionados por la música. Comparte, chatea y vive la música con
                    nosotros.
                    <br>&copy; Joaquin Preiti - Victoria Taño
                </p>
            </div>

            <!-- Sección de enlaces interesantes -->
            <div class="lg:w-1/3 text-center lg:text-left mb-6 lg:mb-0">
                <h3 class="text-lg font-semibold text-gray-400 mb-4">Enlaces interesantes</h3>
                <ul class="text-sm text-gray-400">
                    <li><router-link to="/home" class="hover:text-indigo-400 transition">Home</router-link></li>
                    <li><router-link to="/contact" class="hover:text-indigo-400 transition">Contacto</router-link></li>
                    <li><router-link to="/about-us" class="hover:text-indigo-400 transition">Acerca de</router-link></li>
                    <li><router-link v-if="isLoggedIn" to="/" class="hover:text-indigo-400 transition">Publicaciones</router-link></li>
                    <li><router-link v-if="isLoggedIn" to="/public-chat" class="hover:text-indigo-400 transition">Chat publico</router-link></li>
                </ul>
            </div>

            <!-- Sección de redes sociales -->
            <div class="flex space-x-6">
                <a href="https://www.facebook.com" target="_blank"
                    class="text-gray-400 hover:text-indigo-400 transition">
                    <i class="fab fa-facebook fa-lg"></i>
                </a>
                <a href="https://www.twitter.com" target="_blank"
                    class="text-gray-400 hover:text-indigo-400 transition">
                    <i class="fab fa-twitter fa-lg"></i>
                </a>
                <a href="https://www.instagram.com" target="_blank"
                    class="text-gray-400 hover:text-indigo-400 transition">
                    <i class="fab fa-instagram fa-lg"></i>
                </a>
                <a href="https://www.youtube.com" target="_blank"
                    class="text-gray-400 hover:text-indigo-400 transition">
                    <i class="fab fa-youtube fa-lg"></i>
                </a>
            </div>
        </div>
    </footer>
</template>

<script>
import { getAuth, signOut } from "firebase/auth";

export default {
    data() {
        return {
            isLoggedIn: false,
            fotoPerfil: null,
            openMenu: false,
        };
    },
    mounted() {
        const auth = getAuth();
        this.isLoggedIn = !!auth.currentUser;

        auth.onAuthStateChanged(async (user) => {
            this.isLoggedIn = !!user;
            if (user) {
                this.fotoPerfil = user.photoURL || null;
            }
        });
    },
    methods: {
        async logout() {
            const auth = getAuth();
            await signOut(auth);
            this.isLoggedIn = false;
            this.fotoPerfil = null;
            this.$router.push("/login");
        },
    },
};
</script>
<style scoped>
main {
    align-content: center;
    min-height: 65vh;
}

@import "tailwindcss/tailwind.css";
</style>
