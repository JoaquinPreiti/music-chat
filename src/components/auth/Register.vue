<template>
    <div class="login-register shadow-lg rounded-lg hover:shadow-xl transition-shadow duration-200">
        <div class="wrapper">
            <form @submit.prevent="register" method="POST">
                <div class="login_box">
                    <div v-if="charging" class="flex justify-center items-center">
                        <Loader />
                    </div>
                    <div v-else class="login-header">
                        <span>Registro</span>
                    </div>
                    <div class="input_box">
                        <input type="name" v-model="name" id="name" class="input-field" required>
                        <label for="text" class="label">Username</label>
                        <i class="bx bx-user icon"></i>
                    </div>
                    <div class="input_box">
                        <input type="email" v-model="email" id="email" class="input-field" required>
                        <label for="email" class="label">Email</label>
                        <i class="bx bx-envelope icon"></i>
                    </div>
                    <div class="input_box">
                        <input type="password" v-model="password" id="password" class="input-field" required>
                        <label for="password" class="label">Contraseña</label>
                        <i class="bx bx-lock-alt icon"></i>
                    </div>
                    <div class="input_box text-black">
                        <button type="submit"
                            class="w-full py-2 bg-indigo-500 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-600 transition-transform transform hover:scale-105">
                            Registrarse
                        </button>
                    </div>
                    <div class="register">
                        <span>¿Ya tenes cuenta? <router-link to="/login"
                                class="text-indigo-400 hover:text-indigo-500 hover:underline ">¡Inicia sesion
                                aquí!</router-link></span>
                    </div>
                    <p v-if="mensajeError" class="text-red-500 text-center mt-4">{{ mensajeError }}</p>
                </div>
            </form>
        </div>
    </div>
</template>
<script>
import { getAuth, updateProfile, createUserWithEmailAndPassword } from "firebase/auth";
import Swal from 'sweetalert2';
import mensajeError from './ErrorMessage.vue';
import Loader from '@/components/Loader.vue';

const FIREBASE_AUTH_ERROR_MAP = {
    'auth/invalid-credential': 'Las credenciales ingresadas no coinciden con nuestros registros.',
    'auth/invalid-email': 'El email debe tener un formato correcto.',
    'auth/weak-password': 'El password debe tener al menos 6 caracteres.',
    'auth/missing-password': 'El password no puede estar vacío.',
    'auth/email-already-in-use': 'Ya existe un usuario con ese email.',
};

export default {
    components: { mensajeError, Loader },
    data() {
        return {
            name: '',
            email: '',
            password: '',
            mensajeError: '',
            charging: false,
        };
    },
    methods: {
        async register() {
            const auth = getAuth();
            this.mensajeError = '';
            this.charging = true;

            try {
                const userCredential = await createUserWithEmailAndPassword(auth, this.email, this.password);
                const user = userCredential.user;

                await updateProfile(user, { displayName: this.name });

                Swal.fire({
                    icon: 'success',
                    title: '¡Enhorabuena!',
                    text: '¡Tu cuenta ha sido creada correctamente!',
                });

                this.$router.push("/");
            } catch (error) {
                const errorCode = error.code;

                const mensajePersonalizado = FIREBASE_AUTH_ERROR_MAP[errorCode] || 'Ocurrió un error inesperado.';

                this.mensajeError = mensajePersonalizado;

                Swal.fire({
                    icon: 'error',
                    title: 'Error en el registro :c',
                    text: this.mensajeError,
                });
            } finally {
                this.charging = false;
            }
        }
    }
};
</script>

<style v-if="$route.path === '/register'">
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
}

.login-register {
    width: 75%;
    margin: auto;
    background-image: url('../img/bg.jpg');
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    background-attachment: fixed;
}

.registrar {
    text-decoration: none;
}

.registrar:hover {
    text-decoration: underline;
}

.wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 65vh;
}

.login_box {
    position: relative;
    width: 450px;
    backdrop-filter: blur(25px);
    border: 2px solid rgb(157 23 77);
    border-radius: 15px;
    padding: 7.5em 2.5em 4em 2.5em;
    color: #fff;
    box-shadow: 0px 0px 10px 2px rgba(0, 0, 0, 0.3);
}

.login-header {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgb(157 23 77);
    width: 140px;
    height: 70px;
    border-radius: 0 0 20px 20px;
}

.login-header span {
    font-size: 30px;
    color: #fff
}

.login-header::before {
    content: "";
    position: absolute;
    top: 0;
    left: -30px;
    width: 30px;
    height: 30px;
    border-top-right-radius: 50%;
    background: transparent;
    box-shadow: 15px 0 0 0 rgb(157 23 77);
}

.login-header::after {
    content: "";
    position: absolute;
    top: 0;
    right: -30px;
    width: 30px;
    height: 30px;
    border-top-left-radius: 50%;
    background: transparent;
    box-shadow: -15px 0 0 0 rgb(157 23 77);
}

.input_box {
    position: relative;
    display: flex;
    flex-direction: column;
    margin: 20px 0;
}

.input-field {
    width: 100%;
    height: 55px;
    font-size: 16px;
    background: transparent;
    color: #fff;
    padding-inline: 20px 50px;
    border: 2px solid rgb(157 23 77);
    border-radius: 30px;
    outline: none;
}

#nombre_usuario {
    margin-bottom: 10px;
}

.label {
    position: absolute;
    top: 15px;
    left: 20px;
    transition: .2s;
}

.input-field:focus~.label,
.input-field:valid~.label {
    position: absolute;
    top: -10px;
    left: 20px;
    font-size: 14px;
    background-color: rgb(157 23 77);
    border-radius: 30px;
    color: #000;
    padding: 0 10px;
}

.icon {
    position: absolute;
    top: 18px;
    right: 25px;
    font-size: 20px;
}

.input-submit {
    width: 100%;
    height: 50px;
    background: #ececec;
    font-size: 16px;
    font-weight: 500;
    border: none;
    border-radius: 30px;
    cursor: pointer;
    transition: .3s;
}

.input-submit:hover {
    background-color: #fff;
}

.register {
    text-align: center;
}

.register a {
    font-weight: 500;
}

@media only screen and (max-width:564px) {
    .wrapper {
        padding: 20px;
    }

    .login_box {
        padding: 7.5em 1.5em 4em 1.5em;
    }
}
</style>
