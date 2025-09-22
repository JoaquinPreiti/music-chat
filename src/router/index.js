import { createRouter, createWebHistory } from 'vue-router';
import { getAuth, onAuthStateChanged } from "firebase/auth";


const LoginForm = () => import('../components/auth/Login.vue');
const RegisterForm = () => import('../components/auth/Register.vue');
const Home = () => import('../components/Home.vue');
const AboutUs = () => import('../components/AboutUs.vue');
const Contact = () => import('../components/Contact.vue');
const PublicationsLists = () => import('../components/Publications.vue');
const NewPublication = () => import('../components/NewPublication.vue');
const EditPublication = () => import('../components/EditPublication.vue');
const Profile = () => import('../components/Profile.vue');
const PrivateChat = () => import('../components/ChatPrivado.vue');
const PublicChat = () => import('../components/ChatPublico.vue');
const eror404 = () => import('../components/404.vue')


const routes = [
    { path: '/home', component: Home, name: 'Home' },
    { path: '/about-us', component: AboutUs, name: 'AboutUs' },
    { path: '/contact', component: Contact, name: 'Contact' },
    { path: '/', component: PublicationsLists, name: 'Publications' },
    { path: '/new-publication', component: NewPublication, name: 'NewPublication' },
    { path: '/edit-publication/:id', component: EditPublication, name: 'EditPublication' },
    { path: '/register', component: RegisterForm, name: 'Register' },
    { path: '/login', component: LoginForm, name: 'Login' },
    { path: '/profile', component: Profile, name: 'Profile' },
    { path: '/private-chat/:addresseeId/:addresseeName?', component: PrivateChat, name: 'ChatPrivado' },
    { path: '/public-chat', component: PublicChat, name: 'ChatPublico' },
    { path: '/:pathMatch(.*)*', component: eror404, name: '404' },
]


const router = createRouter({
    history: createWebHistory(),
    routes,
});


router.beforeEach((to, from, next) => {
    const auth = getAuth();
    const publicPages = ['Login', 'Register', 'Home', 'AboutUs'];
    const authRequired = !publicPages.includes(to.name);

    if (!authRequired) {
        next();
        return;
    }

    onAuthStateChanged(auth, user => {
        if (!user) {
            next({ name: 'Login' });
        } else {
            next();
        }
    });
});

export default router;