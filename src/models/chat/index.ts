import { generateSessionUid } from '@/helpers';
import { defineStore } from 'pinia';
import { ref } from 'vue';
import * as api from './api';

export const useChatStore = defineStore('chat', () => {
  const messages = ref<any>([])

  if(!localStorage.getItem('cfa_patient_session_uid')){
    localStorage.setItem('cfa_patient_session_uid', generateSessionUid())
  }
<<<<<<< HEAD
=======
  if(!localStorage.getItem('cfa_practitioner_uid')){
    localStorage.setItem('cfa_practitioner_uid', generateSessionUid())
  }
>>>>>>> e3ed787 (sync)

  async function sendMessage(text : string){
    const response = await api.sendMessage(text)
    return response?.data[0]
  }
  async function getMessages(){
    const response = await api.getMessages()
    messages.value = []
    response?.data?.[0]?.messages.map((row : any) => {
      if(row.human.trim()){
        messages.value.push({
          role: 'human',
          content: row.human
        })
      }
      messages.value.push({
        role: 'ai',
        content: row.ai,
      })
    })
  }

  return {
    sendMessage,
    getMessages,
    messages
  }
});