import * as yup from 'yup'
import { ref } from 'vue'

import { useUserStore } from '@/stores/users';

export const updateProfile = () => {
    const userStore = useUserStore();
    const firstname = ref(userStore.user.firstname)
    const lastname = ref(userStore.user.lastname);

    const loading = ref(false);
    const formSchema = yup.object({
        firstname:yup.string()
        .required('the name is required')
        .max(100,'Your name is too long'),
        lastname:yup.string()
        .required('the lastname is required')
        .max(100,'Your lastname is too long')
    })
    
    function onSubmit(values){
        loading.value = true;
        userStore.updateProfile(values)
        .finally(()=>{
            loading.value = false;
        })
    }

    return { loading, formSchema, onSubmit, firstname, lastname }
}