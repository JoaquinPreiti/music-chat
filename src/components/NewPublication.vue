<template>
    <div class="container mx-auto p-4">
        <Loader v-if="charging" />
        <div v-else>
            <h1 class="text-2xl text-pink-800 text-center font-bold mb-4">Crear Nueva Publicación</h1>
            <form @submit.prevent="craetePublication" class="bg-pink-800 p-6 rounded-lg shadow max-w-lg mx-auto">
                <div class="mb-4">
                    <label for="title" class="block text-white font-semibold mb-2">Título:</label>
                    <input type="text" v-model="title" required class="border rounded-lg w-full p-2" />
                </div>

                <div class="mb-4">
                    <label for="content" class="block text-white font-semibold mb-2">Contenido:</label>
                    <textarea v-model="content" required class="border rounded-lg w-full p-2" rows="5"></textarea>
                </div>

                <div class="mb-4">
                    <label for="archivo" class="block text-white font-semibold mb-2">Archivo:</label>
                    <div class="relative">
                        <input id="archivo" type="file" @change="procesarArchivo" accept="*" class="hidden" />
                        <label for="archivo"
                            class="flex items-center justify-center w-full bg-white text-pink-800 font-semibold border-2 border-dashed border-pink-800 rounded-lg cursor-pointer hover:bg-pink-50 transition p-4">
                            <i class="fa-solid fa-upload mr-2"></i> 
                            <span>{{ archivo ? archivo.name : 'Haz clic para seleccionar un archivo' }}</span>
                        </label>
                    </div>
                </div>

                <div class="flex justify-center">
                    <button type="submit"
                        class="border-4 border-indigo-800 text-white bg-indigo-800 rounded p-2 hover:bg-transparent transition px-4 py-2 mr-2">
                        Crear Publicación
                    </button>
                    <button @click="cancel"
                        class="border-4 border-sky-400 text-white bg-sky-400 rounded p-2 hover:bg-transparent transition px-4 py-2"
                        type="button">
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Swal from 'sweetalert2';
import Loader from './Loader.vue';

export default {
    components: {
        Loader
    },
    data() {
        return {
            title: "",
            content: "",
            archivo: null,
            charging: false,
        };
    },
    methods: {
        procesarArchivo(event) {
            this.archivo = event.target.files[0];
        },

        async craetePublication() {
            const db = getFirestore();
            const auth = getAuth();
            const storage = getStorage();
            const user = auth.currentUser;

            if (user) {
                this.charging = true;
                try {
                    let archivoURL = "";

                    if (this.archivo) {
                        const userId = user.uid;
                        const storageRef = ref(storage, `publications/${userId}/${this.archivo.name}`);
                        const snapshot = await uploadBytes(storageRef, this.archivo);
                        archivoURL = await getDownloadURL(snapshot.ref);
                    }

                    await addDoc(collection(db, "publications"), {
                        title: this.title,
                        content: this.content,
                        archivoURL,
                        fotoPerfil: user.photoURL,
                        userId: user.uid,
                        username: user.displayName || "Usuario Anónimo",
                        email: user.email,
                        createdAt: new Date(),
                    });

                    this.title = "";
                    this.content = "";
                    this.archivo = null;

                    Swal.fire({
                        icon: 'success',
                        title: 'Publicación creada',
                        text: '¡Tu publicación se ha creado exitosamente!',
                    });

                    this.$router.push({ name: 'Publications' });
                } catch (error) {
                    console.error("Error al crear la publicación: ", error);

                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Hubo un problema al crear la publicación. Por favor, inténtalo de nuevo.',
                    });
                } finally {
                    this.charging = false;
                }
            } else {
                Swal.fire({
                    icon: 'warning',
                    title: 'No autenticado',
                    text: 'Debes iniciar sesión para crear una publicación.',
                });
            }
        },
        cancel(){
            this.$router.push({ name: 'Publications' })
        }
    }
};
</script>