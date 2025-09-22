<template>
    <div class="modal-overlay">
        <div class="modal-content bg-indigo-300 rounded shadow p-4">
            <h2 class="text-2xl font-bold mb-4 text-pink-800">Perfil de {{ publication.username || 'Cargando...' }}</h2>

            <div class="flex items-center mb-4">
                <div class="perfil-imagen mr-4">
                    <img v-if="publication.fotoPerfil" :src="publication.fotoPerfil" alt="Foto de perfil"
                        class="rounded w-24 border-4 border-pink-800 h-24 object-cover" />
                    <p v-else class="text-gray-500">Sin foto de perfil</p>
                </div>
                <div>
                    <p class="text-lg font-medium text-pink-800">
                        Nombre: <span class="text-black">{{ publication.username || 'Cargando...' }}</span>
                    </p>
                    <p class="text-lg font-medium text-pink-800">
                        Email: <span class="text-black">{{ publication.email || 'Cargando...' }}</span>
                    </p>
                </div>
            </div>

            <button v-if="publication.userId !== currentUserId" @click="chatPrivado"
                class="border-2 border-pink-800 bg-pink-800 text-white hover:bg-transparent hover:text-pink-800 px-4 py-2 rounded mt-4 flex items-center transition">
                <i class="fa-solid fa-message text-xl mr-2"></i>Enviar mensaje
            </button>
            <p v-else class="text-gray-500 mt-4">No puedes enviarte un mensaje a ti mismo.</p>

            <button @click="$emit('cerrar')" class="mt-4 text-red-500">
                <i class="fa-solid fa-circle-arrow-left mr-2"></i>Cerrar
            </button>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        publication: Object,
        currentUserId: String
    },
    methods: {
        chatPrivado() {
            if (this.publication.userId && this.publication.username) {
                this.$router.push({
                    name: 'ChatPrivado',
                    params: {
                        addresseeId: this.publication.userId,
                        addresseeName: encodeURIComponent(this.publication.username),
                    },
                });
                this.$emit('cerrar');
            }
        }
    }
};
</script>

<style scoped>
.modal-overlay {
    position: fixed;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}

.modal-content {
    border-radius: 8px;
    padding: 1.5rem;
    max-width: 500px;
    width: 100%;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
}
</style>