<template>
    <div class="perfil p-6 bg-indigo-300 rounded-lg shadow-lg">
        <h1 class="text-2xl sm:text-xl font-bold mb-6 text-pink-800">Perfil de usuario</h1>

        <Loader v-if="charging" />

        <div v-else class="flex flex-col md:flex-row gap-6">
            <div
                class="datos-usuario flex-shrink-0 w-full md:w-1/3 bg-zinc-900 drop-shadow-md p-4 rounded-lg shadow-md flex flex-col items-center md:items-start transition-all duration-300 ease-in-out">
                <div class="flex flex-col md:flex-row items-center md:items-center mb-4">
                    <div class="perfil-imagen mr-4 mb-4 md:mb-0">
                        <img v-if="fotoPerfil" :src="fotoPerfil" alt="Foto de perfil"
                            class="rounded-full w-32 h-32 object-cover border-4 border-pink-800 shadow-md">
                        <img v-else src="/img/user.svg" alt="Foto de perfil"
                            class="rounded-full w-32 h-32 object-cover border-4 border-pink-800 shadow-md">
                    </div>
                    <div class="text-center md:text-left">
                        <p class="text-lg sm:text-base text-white mb-2">Nombre: <span class="font-semibold">{{ username
                                }}</span></p>
                        <p class="text-lg sm:text-base text-white mb-2">Email: <span class="font-semibold">{{ email
                                }}</span></p>
                        <p class="text-lg sm:text-base text-white">Miembro desde: <span class="font-semibold">{{
                            userJoinedDate }}</span></p>
                    </div>
                </div>

                <div class="flex w-full">
                    <button @click="toggleEditar"
                        class="w-full border border-pink-800 text-white bg-pink-800 rounded p-3 hover:text-pink-900 hover:bg-transparent transition px-4 py-2 sm:px-4 sm:py-2 sm:text-base mr-1">
                        <i class="fa fa-edit mr-2"></i>
                        Editar Perfil
                    </button>
                    <button @click="toggleModal"
                        class="w-full ml-1 border border-pink-800 text-white bg-pink-800 rounded p-3 hover:text-pink-900 hover:bg-transparent transition px-4 py-2 sm:px-4 sm:py-2 sm:text-base">
                        Restablecer contraseña
                    </button>
                </div>

                <div v-if="modalVisible === 'editar'" class="caja-perfil mt-4 w-full p-4 bg-white shadow-md rounded-lg">
                    <h2 class="text-xl font-semibold text-pink-800 mb-4">Editar Perfil</h2>
                    <form @submit.prevent="actualizarDatos">
                        <div class="mb-4">
                            <label for="nombre" class="block text-sm font-bold text-gray-700">Nuevo Nombre:</label>
                            <input v-model="nuevoUsername" type="text" id="nombre"
                                class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-pink-800">
                        </div>
                        <div class="mb-4">
                            <label for="foto" class="block text-sm font-bold text-gray-700 mb-2">Nueva Foto de
                                Perfil:</label>
                            <div class="relative">
                                <input type="file" id="foto" @change="onFileChange"
                                    class="opacity-0 absolute inset-0 w-full h-full cursor-pointer" />
                                <div
                                    class="border border-pink-800 bg-white border-dashed rounded-lg p-3 text-center text-gray-700 hover:bg-pink-50 hover:text-pink-800 transition-colors cursor-pointer">
                                    <i class="fa-solid fa-upload mr-2"></i>
                                    <span v-if="!newPhoto">Seleccionar archivo</span>
                                    <span v-else>{{ newPhoto.name }}</span>
                                </div>
                            </div>
                        </div>


                        <div class="flex justify-end">
                            <button @click="toggleEditar" type="button"
                                class="text-white bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg mr-2">Cancelar</button>
                            <button type="submit"
                                class="bg-pink-800 text-white px-4 py-2 rounded-lg hover:bg-pink-700">Guardar
                                Cambios</button>
                        </div>
                    </form>
                </div>

                <div v-if="modalVisible === 'restablecer'"
                    class="caja-restablecer mt-4 w-full p-4 bg-white shadow-md rounded-lg">
                    <h2 class="text-xl font-semibold text-pink-800 mb-4">Restablecer Contraseña</h2>
                    <form @submit.prevent="actualizarDatos">
                        <div class="mb-4">
                            <label for="password" class="block text-sm font-bold text-gray-700">Nueva
                                Contraseña:</label>
                            <input v-model="nuevaContraseña" type="password" id="password"
                                class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:outline-none focus:ring-2 focus:ring-pink-800">
                        </div>
                        <div class="flex justify-end">
                            <button @click="toggleModal" type="button"
                                class="text-white bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg mr-2">Cancelar</button>
                            <button type="submit"
                                class="bg-pink-800 text-white px-4 py-2 rounded-lg hover:bg-pink-700">Restablecer</button>
                        </div>
                    </form>
                </div>
            </div>

            <div class="publicaciones flex-1">
                <h2 class="text-xl sm:text-lg font-semibold mb-4 text-pink-800">Mis Publicaciones</h2>
                <Loader v-if="publicationsCharging" />
                <div v-else>
                    <div v-for="publication in publications" :key="publication.id"
                        class="mb-4 flex flex-row items-center gap-4 p-4 border border-gray-200 rounded-lg shadow-md hover:shadow-xl transition bg-zinc-900">
                        <div>
                            <h3 class="text-lg font-semibold text-indigo-500 mb-2">{{ publication.title }}</h3>
                            <p class="text-white text-sm mb-3">{{ publication.content }}</p>
                            <div v-if="publication.fileType === 'image'">
                                <img :src="publication.archivoURL" alt="Imagen de la publicación"
                                    class="w-full h-auto rounded-lg shadow-md sm:w-full md:w-[500px] lg:w-[700px] lg:h-[400px] object-cover border">
                            </div>
                            <div v-else-if="publication.fileType === 'audio'" class="flex w-full">
                                <audio :src="publication.archivoURL" controls></audio>
                            </div>
                            <div v-else="publication.fileType === 'unsupported'">
                                <p class="text-gray-500 text-sm">Este archivo no es compatible para mostrar o no existe.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>



<script>
import { getAuth, updateProfile, updatePassword } from "firebase/auth";
import { getFirestore, collection, query, where, getDocs, updateDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getMetadata, getDownloadURL } from "firebase/storage";
import Loader from './Loader.vue';
import Swal from 'sweetalert2';

export default {
    components: {
        Loader,
    },

    data() {
        return {
            username: '',
            email: '',
            fotoPerfil: '',
            newPhoto: null,
            nuevoUsername: '',
            nuevaContraseña: '',
            userJoinedDate: '',
            publications: [],
            modalVisible: null,
            formularioOn: false,
            charging: false,
            publicationsCharging: false,
            showModal: false,
        };
    },
    async mounted() {
        const auth = getAuth();

        const user = auth.currentUser;

        if (user) {
            this.initializeUser(user);
            await this.loadPublications(user.uid);
        }
    },
    methods: {
        initializeUser(user) {
            this.username = user.displayName || "Sin nombre";
            this.email = user.email;
            this.fotoPerfil = user.photoURL || "/img/user.svg";
            const creationDate = new Date(user.metadata.creationTime);
            this.userJoinedDate = creationDate.toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });
        },

        async loadPublications(uid) {
            this.publicationsCharging = true; // Inicia la carga
            try {
                const db = getFirestore();
                const storage = getStorage();
                const publicationsRef = collection(db, "publications");
                const q = query(publicationsRef, where("userId", "==", uid));
                const publicationsSnapshot = await getDocs(q);

                this.publications = await Promise.all(
                    publicationsSnapshot.docs.map(async (doc) => {
                        const data = doc.data();
                        if (data.archivoURL) {
                            const archivoRef = ref(storage, data.archivoURL);
                            data.archivoURL = await getDownloadURL(archivoRef);
                            const metadata = await getMetadata(archivoRef);
                            data.fileType = this.getFileType(metadata.contentType);
                        }
                        return { id: doc.id, ...data };
                    })
                );
            } catch (error) {
                console.error("Error al cargar publicaciones:", error.message);
            } finally {
                this.publicationsCharging = false; // Finaliza la carga
            }
        },

        getFileType(contentType) {
            if (!contentType) return "unknown";
            if (contentType.startsWith("image/")) return "image";
            if (contentType.startsWith("audio/")) return "audio";
            return "unsupported";
        },

        onFileChange(event) {
            this.newPhoto = event.target.files[0];
        },

        toggleEditar() {
            this.modalVisible = this.modalVisible === 'editar' ? null : 'editar';
        },

        toggleModal() {
            this.modalVisible = this.modalVisible === 'restablecer' ? null : 'restablecer';
        },

        async actualizarDatos() {
            this.charging = true;
            const auth = getAuth();
            const user = auth.currentUser;
            const updates = {};

            try {
                if (this.nuevoUsername && this.nuevoUsername !== user.displayName) {
                    updates.displayName = this.nuevoUsername;
                }
                if (this.nuevaContraseña) {
                    await updatePassword(user, this.nuevaContraseña);
                }
                if (this.newPhoto) {
                    updates.photoURL = await this.uploadNewPhoto(user.uid);
                }
                if (Object.keys(updates).length > 0) {
                    await updateProfile(user, updates);
                    this.updateLocalData(updates);
                }
                if (updates.photoURL) {
                    await this.updatePublicationsPhoto(user.uid, updates.photoURL);
                }
                this.showSuccessAlert("¡Perfil actualizado!", "Los cambios se guardaron correctamente.");
                this.formularioOn = false;
            } catch (error) {
                this.showErrorAlert("Error al actualizar perfil", error.message);
            } finally {
                this.charging = false;
            }
        },

        async uploadNewPhoto(uid) {
            const storage = getStorage();
            const storageRef = ref(storage, `perfil/${uid}/${this.newPhoto.name}`);
            await uploadBytes(storageRef, this.newPhoto);
            return getDownloadURL(storageRef);
        },

        async updatePublicationsPhoto(uid, photoURL) {
            const db = getFirestore();
            const publicationsRef = collection(db, "publications");
            const q = query(publicationsRef, where("userId", "==", uid));
            const publicationsSnapshot = await getDocs(q);

            const updatePromises = publicationsSnapshot.docs.map((doc) =>
                updateDoc(doc.ref, { fotoPerfil: photoURL })
            );
            await Promise.all(updatePromises);
        },

        updateLocalData(updates) {
            if (updates.displayName) this.username = updates.displayName;
            if (updates.photoURL) this.fotoPerfil = updates.photoURL;
        },

        showSuccessAlert(title, text) {
            Swal.fire({
                title,
                text,
                icon: 'success',
                confirmButtonText: 'Aceptar',
                timer: 3000,
            });
        },

        showErrorAlert(title, text) {
            Swal.fire({
                title,
                text,
                icon: 'error',
                confirmButtonText: 'Intentar de nuevo',
            });
        },
    },
};
</script>

<style>
input[type="file"]:focus+div {
    border-color: rgb(157 23 77);
    background-color: rgb(157 23 77);
    color: white;
}
</style>