import { defineStore} from "pinia";  
import { ref } from "vue";

//用户模块 token setToken getToken removeToken
export const useUserStore = defineStore('user', ()=>{
    const token = ref('')
    const setToken = (newToken) => {
        token.value = newToken
    }

    const removeToken = () => {
        token.value=''
    }

    const getToken = () => {
        return token.value
    }   

    return {
        token,
        setToken,
        getToken,
        removeToken
    }
    
},
//希望他是持久化的，就要传递第三个参数
    {
        persist: true
    })