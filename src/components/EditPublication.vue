<template>
    <div class="container mx-auto p-4">
      <h2 class="text-2xl text-pink-800 font-bold mb-4">Editar Publicación</h2>
      <form @submit.prevent="updatePublication" class="bg-white p-6 rounded-lg shadow-md">
        <div class="mb-4">
          <label for="title" class="block text-gray-700 font-semibold mb-2">Título:</label>
          <input type="text" v-model="title" required class="border rounded-lg w-full p-2" />
        </div>
        <div class="mb-4">
          <label for="content" class="block text-gray-700 font-semibold mb-2">Contenido:</label>
          <textarea v-model="content" required class="border rounded-lg w-full p-2"></textarea>
        </div>
        <div class="flex justify-center space-x-4">
          <button type="submit" class="border border-pink-800 text-white bg-pink-800 rounded p-2 hover:bg-transparent hover:text-pink-800 transition px-4 py-2">
            Actualizar
          </button>
          <router-link to="/" class="border border-indigo-400 text-white bg-indigo-500 rounded p-2 hover:bg-transparent hover:text-indigo-500 transition px-4 py-2">
            Cancelar
          </router-link>
        </div>
      </form>
    </div>
  </template>
  
  <script>
import { getFirestore, doc, getDoc, updateDoc } from 'firebase/firestore';
import Swal from 'sweetalert2';

export default {
  data() {
    return {
      title: '',
      content: '',
      id: this.$route.params.id,
    };
  },
  created() {
    this.chargePublications(this.id);
  },
  methods: {
    async updatePublication() {
      const db = getFirestore();
      const docRef = doc(db, "publications", this.id);

      try {
        await updateDoc(docRef, {
          title: this.title,
          content: this.content
        });
        Swal.fire(
            '¡Actualizado!',
            'Publicación actualizada exitosamente.',
            'success'
        )
        this.$router.push({ name: 'Publications' });
      } catch (error) {
        Swal.fire(
            '¡Error!',
            'Error al actualizar la publicación: ' + error.message,
            'error'
        )
      }
    },
    async chargePublications(id) {
      const db = getFirestore();
      const docRef = doc(db, "publications", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        this.title = docSnap.data().title;
        this.content = docSnap.data().content;
      } else {
        Swal.fire(
            'Error',
            'No se encontro la publicacion',
            'error'
        )
      }
    },
    
  }
};
</script>