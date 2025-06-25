import { http } from "@/helpers";

// const getMessages = async () => http.get('https://cfa.itmedical.com/api/v1/patient/chat/messages', {
const getMessages = async () => http.get('/chat', {
  params: {
    cfa_patient_session_uid: localStorage.getItem('cfa_patient_session_uid'), 
    cfa_practitioner_uid: localStorage.getItem('cfa_practitioner_uid')
  }
});
const sendMessage = async (text: string) => http.post('/chat', { 
  text, 
  cfa_patient_session_uid: localStorage.getItem('cfa_patient_session_uid'), 
  cfa_practitioner_uid: localStorage.getItem('cfa_practitioner_uid') 
});

export { getMessages, sendMessage };