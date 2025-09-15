import { defineStore } from "pinia";
import router from "@/router";
import { useUserStore } from "@/stores/users"

// FIREBASE
import {  DB } from "@/utils/firebase";
import { getDoc, doc, setDoc, collection, serverTimestamp } from 'firebase/firestore'

let articleCol = collection(DB,'articles')

export const useArticleStore = defineStore('article',{
    state:()=>({
        homeArticles:'',
        adminArticles:'',
        adminLastVisible:''
    }),
    actions:{
        async addArticle(formData){
            try{
                /// GET USER PROFILE
                const userStore = useUserStore();
                const user = userStore.getUserData;
                /// POST DOC
                const newArticle = doc(articleCol);
                await setDoc(newArticle,{
                    timestamp:serverTimestamp(),
                    owner:{
                        uid: user.uid,
                        firstname: user.firstname,
                        lastname: user.lastname
                    },
                    ...formData
                })

                /// REDIRECT
                router.push({name:'admin_articles'})
                return true
            } catch(error){
                throw new Error(error)
            }
        }
    }
})
