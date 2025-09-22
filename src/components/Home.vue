<template>
    <section class="welcome-section rounded bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-6">
        <div class="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <!-- Contenedor de imagen -->
            <div class="image-container lg:w-1/2 w-full">
                <img src="/img/music-community.webp" alt="Comunidad musical"
                    class="w-full h-[300px] rounded-lg shadow-lg object-cover" />
            </div>


            <!-- Contenedor de texto -->
            <div
                class="text-container lg:w-1/2 mb-6 lg:mb-0 lg:pr-6 bg-black bg-opacity-75 p-6 rounded-lg text-center lg:text-left">
                <h1 class="text-3xl lg:text-4xl font-bold mb-6 text-pink-400">¡Bienvenidos a Music-Chat!</h1>

                <p v-if="!isLoggedIn" class="text-gray-200 text-base lg:text-lg leading-relaxed">
                    Music-Chat es el lugar ideal para conectar con otros amantes de la música. Comparte tus canciones
                    favoritas, forma conciertos y discute sobre tus artistas y géneros preferidos.<br>
                    Explora salas de chat públicas y privadas, publica tus descubrimientos musicales, y disfruta de una
                    comunidad que comparte tu pasión por la música.
                </p>
                <p v-if="isLoggedIn" class="text-gray-200 text-base lg:text-lg leading-relaxed">
                    ¡Bienvenido de nuevo a Music-Chat! Ahora que estás conectado, disfruta de la interacción con otros
                    apasionados de la música.<br>
                    Participa en conversaciones sobre tus artistas y géneros favoritos, comparte tus últimas canciones y
                    descubre nuevos sonidos.<br>
                    Conéctate con otros usuarios en salas de chat públicas o privadas y sigue ampliando tu red musical.
                </p>
                <div v-if="!isLoggedIn" class="mt-6">
                    <router-link to="/register"
                        class="inline-block px-4 py-2 bg-pink-600 text-white rounded-full shadow-lg hover:bg-pink-500 transition duration-300 transform hover:scale-105">
                        Únete ahora
                    </router-link>
                </div>
                <div v-if="isLoggedIn" class="mt-6">
                    <router-link to="/public-chat"
                        class="inline-block px-4 py-2 bg-pink-600 text-white rounded-full shadow-lg hover:bg-pink-500 transition duration-300 transform hover:scale-105">
                        ¡Comenza una conversacion!
                    </router-link>
                </div>
            </div>

        </div>
    </section>
</template>

<style scoped>
body {
    font-family: "Inter", sans-serif;
}

.welcome-section {
    background-image: url('/img/bg.webp');
    background-size: cover;
    background-position: center;
}
</style>

<script>
import { getAuth, signOut } from "firebase/auth";

export default {
    data() {
        return {
            isLoggedIn: false,
            fotoPerfil: null,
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
    name: "Home",
};

</script>