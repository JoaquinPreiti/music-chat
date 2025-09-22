<template>
    <div class="p-4 bg-indigo-300 rounded-lg max-w-3xl mx-auto">
        <h1 class="text-2xl mb-4 text-pink-800 font-bold tracking-wide">Chat Privado con {{ addresseeName }}</h1>

        <div v-if="currentConversation.length" class="mb-4 max-h-[400px] overflow-y-auto p-4 rounded-lg">
            <div v-for="message in currentConversation" :key="message.id"
                :class="['mb-4 p-3 rounded-lg max-w-[50%]', message.user === actualUser ? 'bg-green-200 self-end ml-auto text-right' : 'self-start text-left bg-gray-200 text-gray-900']">
                <p class="text-lg">{{ message.text }}</p>
                <span class="block text-sm text-gray-600 mt-1">{{ formatFecha(message.timestamp) }}</span>
            </div>
        </div>

        <div v-if="addresseeId" class="flex mt-4">
            <input v-model="privateMessage" placeholder="Escribe un mensaje"
                class="p-2 border-2 border-indigo-300 rounded-lg flex-grow mr-2 focus:outline-none focus:ring-2 focus:ring-pink-800" />
            <button @click="sendPrivateMessage"
                class="border-2 border-pink-800 text-white bg-pink-800 rounded-lg px-4 py-2 hover:bg-transparent hover:text-pink-800 transition text-sm sm:text-base">
                Enviar
            </button>
        </div>
    </div>
</template>

<script>
import { getFirestore, collection, addDoc, onSnapshot } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export default {
    data() {
        return {
            currentConversation: [],
            privateMessage: '',
            addresseeId: this.$route.params.addresseeId,
            addresseeName: decodeURIComponent(this.$route.params.addresseeName || 'Usuario Desconocido'),
            actualUser: null,
        };
    },
    created() {
        this.chargeConversation();
        const auth = getAuth();
        this.actualUser = auth.currentUser.uid;
    },
    watch: {
        '$route.params.addresseeId'(newId) {
            this.addresseeId = newId;
            this.addresseeName = decodeURIComponent(this.$route.params.addresseeName || 'Usuario Desconocido');
            this.chargeConversation();
        }
    },
    methods: {
        chargeConversation() {
            const db = getFirestore();
            onSnapshot(collection(db, 'privateChat'), (snapshot) => {
                this.currentConversation = snapshot.docs
                    .map(doc => ({ id: doc.id, ...doc.data() }))
                    .filter(message =>
                        (message.user === this.actualUser && message.adressee === this.addresseeId) ||
                        (message.adressee === this.actualUser && message.user === this.addresseeId)
                    );

                const otroUsuario = this.currentConversation.find(message => message.user !== this.actualUser);
                if (otroUsuario) {
                    this.addresseeName = otroUsuario.addresseeMessage;
                }
            });
        },
        async sendPrivateMessage() {
            if (this.privateMessage.trim() === '' || !this.addresseeId) return;
            const db = getFirestore();
            const auth = getAuth();
            const user = auth.currentUser;

            try {
                await addDoc(collection(db, 'privateChat'), {
                    user: user.uid,
                    adressee: this.addresseeId,
                    text: this.privateMessage,
                    addresseeMessage: user.displayName || 'Anónimo',
                    timestamp: Date.now(),
                });
                this.privateMessage = '';
            } catch (error) {
                console.error("Error al enviar el mensaje privado: ", error);
            }
        },
        formatFecha(timestamp) {
            const fecha = new Date(timestamp);
            return `${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        },
    },
};
</script>