import { defineStore } from "pinia";
import router from "@/router";

// FIREBASE
import { AUTH, DB } from "@/utils/firebase";

const DEFAULT_USER = {
  uid:null,
  email:null,
  firstname:null,
  lastname:null,
  isAdmin:null
}

export const useUserStore = defineStore('user',{
  state:()=>({
    loading:false,
    user: DEFAULT_USER,
    auth: false
  }),
  actions:{
    
  }
})