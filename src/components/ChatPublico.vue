<template>
    <div class="rounded h-full flex flex-col w-4/5 mx-auto bg-indigo-300 text-white p-4">
        <h1 class="text-2xl font-bold text-pink-800 mb-4">Chat Público</h1>

        <Loader v-if="charging" />

        <div v-else class="flex flex-col flex-1 gap-4 overflow-y-auto">
            <div v-for="mensaje in mensajesPublicos" :key="mensaje.id" :class="[
                'max-w-4xl p-4 rounded-lg shadow-md break-words w-full sm:w-2/5',
                mensaje.userId === user.uid
                    ? 'self-end text-right bg-green-300'
                    : 'self-start text-left bg-gray-200 text-gray-900']">
                <div v-if="mensaje.userId !== user.uid" class="flex items-center mb-2 space-x-4"
                    @click="openModal(mensaje)">
                    <img v-if="mensaje.fotoPerfil" :src="mensaje.fotoPerfil" alt="Foto de perfil"
                        class="rounded-full w-16 h-16 border-4 object-cover border-pink-800" />

                    <i v-else class="fa-solid fa-user fa-lg text-gray-500"></i>
                    <strong class="text-2xl font-bold text-pink-800">{{ mensaje.user }}</strong>
                </div>

                <p class="text-black text-lg">{{ mensaje.text }}</p>
                <span class="text-sm text-gray-500 mt-2 block">{{ formatTimestamp(mensaje.timestamp) }}</span>
            </div>
        </div>


        <div class="mt-4 flex items-center gap-2">
            <input v-model="textMessage" placeholder="Escribe un mensaje" @keydown.enter="sendMessage" 
            class="flex-1 p-2 rounded-lg border-2 border-gray-500 focus:outline-none focus:ring-2 text-black
            focus:ring-gray-600"
            />

            <button @click="sendMessage"
                class="bg-pink-800 text-white px-4 py-2 rounded-lg border-2 border-pink-800 hover:bg-transparent 0 transition">
                Enviar
            </button>
        </div>
    </div>

    <ModalProfile v-if="showModal" :publication="mensajeSeleccionado" @cerrar="showModal = false" />
</template>


<script>
import { getAuth } from "firebase/auth";
import { getFirestore, collection, addDoc, onSnapshot } from "firebase/firestore";
import { getStorage, ref, getDownloadURL } from "firebase/storage";
import Loader from "./Loader.vue";
import ModalProfile from './ModalProfile.vue';
import Swal from 'sweetalert2';

export default {
    components: {
        Loader,
        ModalProfile,
    },
    data() {
        return {
            mensajesPublicos: [],
            textMessage: "",
            user: null,
            email: null,
            fotoPerfil: null,
            charging: true,
            showModal: false,
            mensajeSeleccionado: null,
        };
    },

    async created() {
        const auth = getAuth();
        const storage = getStorage();
        this.user = auth.currentUser;

        if (this.user?.photoURL) {
            try {
                const fotoRef = ref(storage, this.user.photoURL);
                this.fotoPerfil = await getDownloadURL(fotoRef);
            } catch (error) {
                console.error("Error al cargar la foto de perfil:", error);
                this.fotoPerfil = "/img/user.svg";
            }
        }
        this.obtainMessages();
    },
    methods: {
        obtainMessages() {
            const db = getFirestore();
            const chatPublicoRef = collection(db, "publicChat");

            onSnapshot(chatPublicoRef, (snapshot) => {
                this.mensajesPublicos = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                })).sort((a, b) => a.timestamp - b.timestamp);

                this.charging = false;
            });
        },

        formatTimestamp(timestamp) {
            const date = new Date(timestamp);
            return new Intl.DateTimeFormat("es-ES", {
                dateStyle: "short",
                timeStyle: "short",
            }).format(date);
        },

        openModal(mensaje) {
            this.mensajeSeleccionado = {
                username: mensaje.user,
                fotoPerfil: mensaje.fotoPerfil || '/img/user.svg',
                email: mensaje.email || 'No disponible',
                ...mensaje
            };
            this.showModal = true;
        },

        async sendMessage() {
            if (this.textMessage.trim()) {
                const db = getFirestore();
                const nuevoMensaje = {
                    user: this.user?.displayName,
                    email: this.user?.email,
                    text: this.textMessage,
                    timestamp: Date.now(),
                    userId: this.user?.uid,
                    fotoPerfil: this.fotoPerfil,
                };

                try {
                    await addDoc(collection(db, "publicChat"), nuevoMensaje);
                    this.textMessage = "";
                } catch (error) {
                    Swal.fire(
                        'Error',
                        'Error al enviar el mensaje: ' + error,
                        'error',
                    )
                }
            }
        },
    },

};
</script>
