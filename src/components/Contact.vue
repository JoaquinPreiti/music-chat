<template>
    <div class="container mx-auto p-4 sm:p-6 md:max-w-3xl lg:max-w-6xl">
        <div class="w-full mx-auto flex flex-col bg-indigo-300 p-4 sm:p-6 rounded-lg shadow-lg">
            <!-- Sección de Contacto -->
            <div
                class="mb-4 sm:mb-6 p-4 sm:p-6 border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 bg-gray-200">
                <h1 class="text-2xl text-center md:text-left font-bold text-pink-800 mb-4">Contáctanos</h1>

                <p class="text-black text-lg sm:text-xl text-center md:text-left mb-6">
                    ¿Tienes preguntas, sugerencias o necesitas ayuda? ¡Estamos aquí para ti!
                </p>

                <form @submit.prevent="submitContactForm">
                    <div class="form-group mb-4">
                        <label for="name" class="block text-black font-bold mb-2">Nombre</label>
                        <input type="text" id="name" v-model="contactForm.name" required
                            class="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400" />
                    </div>

                    <div class="form-group mb-4">
                        <label for="email" class="block text-black font-bold mb-2">Correo Electrónico</label>
                        <input type="email" id="email" v-model="contactForm.email" required
                            class="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400" />
                    </div>

                    <div class="form-group mb-4">
                        <label for="message" class="block text-black font-bold mb-2">Mensaje</label>
                        <textarea id="message" v-model="contactForm.message" rows="5" required
                            class="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"></textarea>
                    </div>

                    <button type="submit"
                        class="bg-pink-800 w-full text-white px-6 py-2 rounded-lg shadow hover:bg-pink-700">
                        Enviar
                    </button>
                </form>

                <p v-if="formStatus" class="form-status text-green-600 font-bold mt-4">{{ formStatus }}</p>
            </div>
        </div>
    </div>

</template>

<script>
export default {
    name: "Contact",
    data() {
        return {
            contactForm: {
                name: "",
                email: "",
                message: "",
            },
            formStatus: "",
        };
    },
    methods: {
        submitContactForm() {
            this.formStatus = "¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.";
            this.contactForm = { name: "", email: "", message: "" };
        },
    },
};
</script>
