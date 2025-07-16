<template>
  <div class="cfa-chat-widget">
    <ChatToggle 
      v-model:isOpen="isOpen" 
    />
    <transition :name="widgetStore.isMobile ? 'cfa-chat-fade' : 'cfa-chat-swoop'">
      <div class="cfa-chat-window" v-if="isOpen" :class="{'cfa-chat-window--mobile': widgetStore.isMobile}">
        <header class="cfa-chat-header">
          <span><IconAssistant :color="'white'"/>Care Flow AI Assistant</span>
          <button class="cfa-chat-close" @click="isOpen = false">×</button>
        </header>
        <div class="cfa-chat-body">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            class="cfa-chat-message"
            :class="'cfa-chat-message--' + msg.role"
          >
            <VueMarkdown :source="msg.content" v-if="msg.role === 'ai' && msg.content" class="msg msg-ai"></VueMarkdown>
            <template class="msg msg-human" v-else>{{ msg.content }}</template>
          </div>
          <div v-if="isThinking" class="cfa-chat-message cfa-chat-thinking">
            <span>Assistant is thinking{{ dots }}</span>
          </div>
        </div>
        <div class="cfa-chat-suggestions">
          <div v-for="s in suggestions" @click="sendMessage(s)" class="cfa-chat-suggestion">{{ s }}</div>
        </div>
        <footer class="cfa-chat-footer">
          <InputTextarea @keydown.enter="keyDownEnter" v-model="input" placeholder="Type your message..." style="font-size: 16px;"/>
          <IconSend class="iconSend" @click="sendMessage()" />
        </footer>
      </div>
    </transition>
  </div>
</template>


<script setup lang="ts">
import { computed, onBeforeMount, onMounted, ref, watch } from 'vue'
import { ChatToggle, IconAssistant, IconSend, InputTextarea } from '@/ui'
import { useChatStore, useWidgetStore } from '@/models'
import { storeToRefs } from 'pinia'
import VueMarkdown from 'vue-markdown-render'

const isOpen = ref(false)
const input = ref('')
const dots = ref('')
const isThinking = ref(false)
const widgetStore = useWidgetStore()
const chatStore = useChatStore()
const { messages } = storeToRefs(chatStore)
const suggestions = computed(() => {
  const lastMessage = messages.value?.[messages.value.length - 1]
  if(lastMessage?.token){
    localStorage.setItem('cfa_token', lastMessage?.token)
  }
  return lastMessage?.suggestions
})

function keyDownEnter(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey && !widgetStore.isMobile && !e.ctrlKey) {
    e.preventDefault()
    sendMessage()
  }
}
async function sendMessage(msg?: string) {
  const text = msg ?? input.value.trim()
  if (!text) return
  if (!msg) input.value = ''
  messages.value.push({
    role: 'human',
    content: text
  })
  isThinking.value = true
  
  const interval = setInterval(() => {
    dots.value = dots.value.length < 3 ? dots.value + '.' : ''
  }, 250)
  try {
    const response = await chatStore.sendMessage(text)
    if(response?.token){
      localStorage.setItem('cfa_token', response?.token)
    }
    await chatStore.getMessages()
  } catch (error) {
    console.log(error)
  } finally {
    isThinking.value = false
    clearInterval(interval)
    dots.value = ''
  }
}

onBeforeMount(()=>{
  widgetStore.isMobile = window.innerWidth < 768
  addEventListener('resize', () => {
    widgetStore.isMobile = window.innerWidth < 768
  })
})

onMounted(async ()=>{
  await chatStore.getMessages()
})

watch(messages, () => {
  setTimeout(() => {
    const chatBody = document.querySelector('.cfa-chat-body')
    if (chatBody) {
      chatBody.scrollTop = chatBody.scrollHeight
    }
  }, 0)
}, { deep: true })
watch(() => isOpen.value, () => {
  setTimeout(() => {
    const chatBody = document.querySelector('.cfa-chat-body')
    if (chatBody) {
      chatBody.scrollTop = chatBody.scrollHeight
    }
  }, 0)
})
</script>
<style scoped lang="scss">
.cfa-chat-thinking {
  color: var(--color-grey);
}
.cfa-chat-window--mobile {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: fixed;
  width: auto;
  height: auto;
  margin: 0;
  border-radius: 0;
}
.cfa-chat-suggestions{
  display: flex;
  flex-wrap: wrap;
  flex-direction: row-reverse;
  justify-content: flex-start;
  background: var(--color-primary-background);
  padding: 0 10px;
  .cfa-chat-suggestion{
    padding: 5px;
    background-color: var(--color-primary-light);
    border-radius: 5px;
    cursor: pointer;
    margin-bottom: 10px;
    margin-left: 10px;
  }
}
</style>