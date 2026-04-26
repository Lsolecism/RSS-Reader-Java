import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {faFacebookF, faQq, faInstagram, faGithub, faYoutube,} from '@fortawesome/free-brands-svg-icons'
library.add(faFacebookF, faQq, faInstagram, faGithub, faYoutube)

const app = createApp(App)
app.component('FontAwesomeIcon', FontAwesomeIcon)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(createPinia())
app.use(router)
app.mount('#app')