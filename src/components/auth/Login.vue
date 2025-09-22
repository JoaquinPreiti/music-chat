<template>
    <div class="login-register shadow-lg rounded-lg hover:shadow-x1 transition-shadow duration-200">
        <div class="wrapper">
            <form @submit.prevent="login" method="POST">
                <div class="login_box">
                    <div v-if="charging" class="flex justify-center items-center">
                        <Loader />
                    </div>
                    <div v-else class="login-header">
                        <span>Login</span>
                    </div>
                    <div class="input_box">
                        <input type="email" v-model="email" id="email" class="input-field" required>
                        <label for="email" class="label">Email</label>
                        <i class="bx bx-envelope icon"></i>
                    </div>
                    <div class="input_box">
                        <input :type="showPassword ? 'text' : 'password'" v-model="password" id="password"
                            class="input-field" required>
                        <label for="password" class="label">Contraseña</label>
                        <button type="button" @click="togglePasswordVisibility" class="icon toggle-password">
                            <i :class="showPassword ? 'bx bx-hide' : 'bx bx-show'"></i>
                        </button>
                    </div>

                    <div class="input_box text-black">
                        <button type="submit"
                            class="w-full py-2 bg-indigo-500 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-600 transition-transform transform hover:scale-105">
                            Iniciar sesión
                        </button>
                    </div>
                    <div class="register">
                        <span>¿Aun no tenes cuenta? <router-link to="/register"
                                class="text-indigo-400 hover:text-indigo-500 hover:underline ">Regístrate
                                aquí</router-link></span>
                    </div>
                    <p v-if="mensajeError" class="text-red-500 text-center mt-4">{{ mensajeError }}</p>
                </div>
            </form>
        </div>
    </div>
</template>
<script>
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import Loader from '@/components/Loader.vue';
import Swal from 'sweetalert2';

const FIREBASE_AUTH_ERROR_MAP = {
    'auth/invalid-credential': 'Las credenciales ingresadas no coinciden con nuestros registros.',
    'auth/invalid-email': 'El email debe tener un formato correcto.',
    'auth/weak-password': 'El password debe tener al menos 6 caracteres.',
    'auth/missing-password': 'El password no puede estar vacío.',
    'auth/email-already-in-use': 'Ya existe un usuario con ese email.',
};

export default {
    components: {
        Loader
    },
    data() {
        return {
            email: '',
            password: '',
            mensajeError: '',
            charging: false,
            showPassword: false, // Nueva variable
        };
    },
    methods: {
        togglePasswordVisibility() {
            this.showPassword = !this.showPassword;
        },
        // Método existente
        async login() {
            const auth = getAuth();
            this.mensajeError = '';
            this.charging = true;
            try {
                await signInWithEmailAndPassword(auth, this.email, this.password);

                Swal.fire({
                    title: '¡Bienvenido!',
                    text: 'Has iniciado sesión correctamente.',
                    icon: 'success',
                    confirmButtonText: 'Aceptar',
                    timer: 3000,
                });

                this.$router.push('/');
            } catch (error) {
                const errorCode = error.code;
                const mensajePersonalizado = FIREBASE_AUTH_ERROR_MAP[errorCode] || 'Ocurrió un error inesperado.';
                this.mensajeError = mensajePersonalizado;

                Swal.fire({
                    title: 'Error',
                    text: this.mensajeError,
                    icon: 'error',
                    confirmButtonText: 'Intentar de nuevo',
                });
            } finally {
                this.charging = false;
            }
        },
    }
}
</script>


<style v-if="$route.path === '/login'">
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
    min-height: 64.6vh;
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

.toggle-password {
    position: absolute;
    top: 15px;
    right: 25px; 
    background: none;
    border: none;
    color: #fff;
    font-size: 20px;
    cursor: pointer;
    outline: none;
}


@media only screen and (max-width: 768px) {
    .wrapper {
        padding: 15px;
    }

    .login_box {
        width: 100%;
        padding: 6em 1em 3em 1em;
        border: 1px solid rgb(159 18 57);
    }

    .login-header {
        width: 140px;
        height: 60px;
    }

    .login-header span {
        font-size: 24px;
    }

    .input_box {
        margin: 15px 0;
    }

    .input-field {
        height: 50px;
        font-size: 14px;
        padding: 0 15px;
    }

    .icon {
        right: 15px;
    }

    #togglePassword {
        right: 20px;
    }

    .input-submit {
        height: 45px;
        font-size: 14px;
    }
}

@media only screen and (max-width: 576px) {
    .wrapper {
        padding: 10px;
    }

    .login_box {
        padding: 5em 1em 3em 1em;
    }

    .login-header {
        width: 120px;
        height: 50px;
    }

    .login-header span {
        font-size: 20px;
    }

    .input-box {
        margin: 10px 0;
    }

    .input-field {
        height: 45px;
        font-size: 12px;
    }

    #togglePassword {
        right: 15px;
    }

    .input-submit {
        height: 40px;
        font-size: 12px;
    }
}
</style>