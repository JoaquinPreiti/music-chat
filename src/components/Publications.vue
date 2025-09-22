<template>
    <div class="container mx-auto p-4 sm:p-6 md:max-w-3xl lg:max-w-6xl">
        <div class="w-full mx-auto flex flex-col bg-indigo-300 p-4 sm:p-6 rounded-lg shadow-lg">
            <h1 class="hidden">Publicaciones</h1>
            <router-link to="/new-publication"
                class="border border-pink-800 text-white bg-pink-800 rounded p-2 hover:bg-pink-900  transition text-center mx-auto mb-6 w-full">
                Crear publicación
            </router-link>


            <div v-if="charging">
                <Loader />
            </div>

            <div v-else>
                <div v-for="publication in publications" :key="publication.id"
                    class="mb-4 sm:mb-6 p-4 sm:p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 bg-gray-200">
                    <div class="flex items-center justify-between mb-4 space-x-4">
                        <div class="flex items-center space-x-4 cursor-pointer" @click="openModal(publication)">
                            <img v-if="publication.fotoPerfil" :src="publication.fotoPerfil"
                                alt="Foto de perfil del usuario"
                                class="rounded-full w-24 h-24 object-cover border-4 border-pink-800"
                                @error="publication.fotoPerfil = '/img/user.svg'" />

                            <i v-else class="fa-solid fa-user fa-lg"></i>
                            <div>
                                <p class="text-gray-800 font-semibold text-base sm:text-lg">
                                    Por: <span class="text-pink-800">{{ publication.username }}</span>
                                </p>
                                <p class="text-gray-500 text-xs sm:text-sm">{{ publication.email }}</p>
                            </div>
                        </div>
                    </div>

                    <h2 class="text-lg sm:text-xl lg:text-2xl font-semibold text-indigo-500">{{ publication.title }}
                    </h2>
                    <p class="text-gray-600 mb-4 sm:text-sm">{{ publication.content }}</p>
                    <div v-if="publication.archivoURL" class="mt-4 mb-4">
                        <div v-if="publication.fileType === 'image'">
                            <img :src="publication.archivoURL" alt="Imagen de la publicación"
                                class="w-full h-auto rounded-lg shadow-md sm:w-full md:w-[500px] lg:w-[700px] lg:h-[400px] object-cover">
                        </div>
                        <div v-else-if="publication.fileType === 'audio'">
                            <audio :src="publication.archivoURL" controls class="w-full"></audio>
                        </div>
                    </div>

                    <p class="text-gray-500 text-xs sm:text-sm text-right mt-4">
                        Publicado el: {{ formatDate(publication.createdAt) }}
                    </p>

                    <div class="flex justify-end items-center mt-4" v-if="publicationPropietario(publication.userId)">
                        <button @click="editPublication(publication.id)"
                            class="flex items-center space-x-2 px-3 py-1 bg-indigo-500 mr-3 text-white rounded-md hover:bg-indigo-600 transition text-xs sm:text-sm">
                            <i class="fa-solid fa-pen-to-square text-lg"></i>
                            <span>Editar</span>
                        </button>

                        <button @click="deletePublication(publication.id)"
                            class="flex items-center space-x-2 px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition text-xs sm:text-sm">
                            <i class="fa-solid fa-trash text-lg"></i>
                            <span>Eliminar</span>
                        </button>
                    </div>


                    <Comentaries :publicationId="publication.id" class="mt-6" />
                </div>
            </div>
        </div>

        <ModalProfile v-if="showModal" :publication="publicationSelected" @cerrar="showModal = false" />

    </div>
</template>

<script>
import { getFirestore, collection, query, orderBy, getDocs, deleteDoc, doc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage, ref, getDownloadURL } from "firebase/storage";
import Comentaries from './Comentaries.vue';
import ModalProfile from './ModalProfile.vue';
import Loader from './Loader.vue';
import Swal from 'sweetalert2';

export default {
    components: { Comentaries, ModalProfile, Loader },
    data() {
        return {
            publications: [],
            userId: null,
            isLoggedIn: false,
            fotoPerfil: null,
            showModal: false,
            publicationSelected: null,
            charging: true,
        };
    },
    async mounted() {
        await this.loadUser();
        await this.loadPublications();
    },
    methods: {
        async loadUser() {
            const auth = getAuth();
            const user = auth.currentUser;

            if (!user) {
                this.isLoggedIn = false;
                return;
            }

            this.isLoggedIn = true;
            this.userId = user.uid;
            this.username = user.displayName || "Username";

            if (user.photoURL) {
                try {
                    const storage = getStorage();
                    const fotoRef = ref(storage, user.photoURL);
                    this.fotoPerfil = await getDownloadURL(fotoRef);
                } catch (error) {
                    console.error("Error al cargar la foto de perfil:", error);
                    this.fotoPerfil = "/img/user.svg";
                }
            }
        },
        async loadPublications() {
            const db = getFirestore();
            const storage = getStorage();
            const publicationsRef = collection(db, "publications");
            const q = query(publicationsRef, orderBy("createdAt", "desc"));
            const publicationsSnapshot = await getDocs(q);

            this.publications = await Promise.all(
                publicationsSnapshot.docs.map(async (docSnapshot) => {
                    const data = docSnapshot.data();
                    let fotoPerfil = data.fotoPerfil || "/img/user.svg";
                    if (fotoPerfil && !fotoPerfil.startsWith("http")) {
                        try {
                            const fotoRef = ref(storage, fotoPerfil);
                            fotoPerfil = await getDownloadURL(fotoRef);
                        } catch (error) {
                            console.error("Error al obtener la foto de perfil:", error);
                        }
                    }

                    if (data.archivoURL && !data.archivoURL.startsWith("http")) {
                        try {
                            const archivoRef = ref(storage, data.archivoURL);
                            data.archivoURL = await getDownloadURL(archivoRef);
                        } catch (error) {
                            console.error("Error al obtener el archivo de la publicación:", error);
                        }
                    }

                    if (!data.fileType && data.archivoURL) {
                        data.fileType = data.archivoURL.includes(".mp3") ? "audio" : "image";
                    }

                    return {
                        id: docSnapshot.id,
                        ...data,
                        fotoPerfil
                    };
                })
            );

            this.charging = false;
        },
        formatDate(timestamp) {
            const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
            return new Intl.DateTimeFormat('es-ES', {
                dateStyle: 'long',
                timeStyle: 'short',
            }).format(date);
        },
        publicationPropietario(publicationUserId) {
            const auth = getAuth();
            const user = auth.currentUser;

            if (!user) return false;

            const isAdmin = user.email === "admin@admin.com";
            return isAdmin || this.userId === publicationUserId;
        },
        editPublication(publicationId) {
            this.$router.push({ name: 'EditPublication', params: { id: publicationId } });
        },
        async deletePublication(publicationId) {
            try {
                const resultado = await Swal.fire({
                    title: '¿Estás seguro?',
                    text: '¡Esta acción no se puede deshacer!',
                    icon: 'warning',
                    confirmButtonText: 'Sí, eliminar',
                    cancelButtonText: 'Cancelar',
                    showCancelButton: true,
                    confirmButtonColor: 'rgb(12 74 110)',
                    cancelButtonColor: 'rgb(157 23 77)',

                });

                if (resultado.isConfirmed) {
                    const db = getFirestore();
                    await deleteDoc(doc(db, "publications", publicationId));

                    Swal.fire(
                        '¡Eliminado!',
                        'La publicación ha sido eliminada.',
                        'success'
                    );

                    await this.loadPublications();
                }
            } catch (error) {
                console.error("Error al eliminar la publicación: ", error);
                Swal.fire(
                    'Error',
                    'Hubo un problema al eliminar la publicación. Inténtalo de nuevo.',
                    'error'
                );
            }
        },
        openModal(publication) {
            this.publicationSelected = publication;
            this.showModal = true;
        }
    }
};
</script>
