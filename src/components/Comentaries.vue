<template>
  <div class="comentarios mt-4">
    <h3 class="text-lg sm:text-base text-indigo-500 font-semibold">Comentarios</h3>
    <form @submit.prevent="addComent" class="mb-4 flex h-18">
      <input type="text" v-model="newComent" placeholder="Escribe un comentario..."
        class="border rounded p-2 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-pink-800"
        required />
      <button type="submit"
        class="border border-pink-800 text-white bg-pink-800 rounded ml-2 p-2 hover:bg-transparent hover:text-pink-800 transition flex items-center">Enviar<i
          class="fa-regular fa-comment-dots ml-2"></i></button>
    </form>
    <ul>
      <li v-for="(coment, index) in coments" :key="coment.id" class="p-2 border-b last:border-0">
        <strong class="text-pink-800">{{ coment.username }}</strong>: {{ coment.texto }}
        <button v-if="canManageComent(coment.userId)" @click="deleteComent(coment.id)" class="text-red-500 ml-2">
          Eliminar
        </button>
      </li>
    </ul>
  </div>
</template>

<script>
import { getFirestore, collection, addDoc, getDocs, query, where, deleteDoc, doc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import Swal from 'sweetalert2';

export default {
  props: ['publicationId'],
  data() {
    return {
      newComent: '',
      coments: [],
      auth: getAuth()
    };
  },
  async mounted() {
    await this.obtainComent();
  },
  methods: {
    async obtainComent() {
      const db = getFirestore();
      const comentariosRef = collection(db, "comentaries");
      const q = query(comentariosRef, where("publicationId", "==", this.publicationId));
      const comentariosSnapshot = await getDocs(q);

      this.coments = comentariosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },
    async addComent() {
      if (this.newComent.trim() !== '') {
        const db = getFirestore();
        const user = this.auth.currentUser;

        try {
          const docRef = await addDoc(collection(db, "comentaries"), {
            publicationId: this.publicationId,
            texto: this.newComent.trim(),
            username: user ? user.displayName || "Usuario Anónimo" : "Usuario Anónimo",
            userId: user ? user.uid : null,
            createdAt: new Date()
          });

          this.coments.push({
            id: docRef.id,
            texto: this.newComent.trim(),
            username: user ? user.displayName || "Usuario Anónimo" : "Usuario Anónimo",
            userId: user ? user.uid : null
          });
          this.newComent = '';

          Swal.fire(
            '¡Comentario agregado!',
            'Tu comentario se ha añadido exitosamente.',
            'success'
          );
        } catch (error) {
          console.error("Error al agregar el comentario: ", error);
          Swal.fire(
            'Error',
            'Hubo un problema al agregar tu comentario. Inténtalo de nuevo.',
            'error'
          );
        }
      } else {
        Swal.fire(
          'Advertencia',
          'El comentario no puede estar vacío.',
          'warning'
        );
      }
    },
    async deleteComent(id) {
      Swal.fire({
        title: '¿Estás seguro?',
        text: "No podrás revertir esta acción.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
      }).then(async (result) => {
        if (result.isConfirmed) {
          const db = getFirestore();
          try {
            await deleteDoc(doc(db, "comentaries", id));
            this.coments = this.coments.filter(coment => coment.id !== id);
            Swal.fire(
              'Eliminado!',
              'El comentario ha sido eliminado.',
              'success'
            );
          } catch (error) {
            console.error("Error al eliminar el comentario: ", error);
            Swal.fire(
              'Error',
              'Hubo un problema al eliminar el comentario. Inténtalo de nuevo.',
              'error'
            );
          }
        }
      });
    },
    canManageComent(userId) {
      const user = this.auth.currentUser;
      if (!user) return false;

      const isAdmin = user.email === "admin@admin.com";
      return isAdmin || userId === user.uid;
    }
  }
};
</script>