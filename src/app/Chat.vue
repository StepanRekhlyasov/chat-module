<template>
  <div class="cfa-chat-widget" :class="{'cfa-chat-widget--mobile': widgetStore.isMobile}">
    <ChatToggle 
      v-model:isOpen="isOpen" 
    />
    <transition :name="widgetStore.isMobile ? 'cfa-chat-fade' : 'cfa-chat-swoop'">
      <div class="cfa-chat-window" v-if="isOpen" :class="{'cfa-chat-window--mobile': widgetStore.isMobile}">
        <header class="cfa-chat-header">
          <CareFlowAssistantText :theme="'light'"/>
          <IconClose @click="isOpen = false" class="cfa-chat-close" />
        </header>
        <div class="cfa-chat-body">
          <template v-for="(msg) in messages" :key="msg.id">
            <div
              v-if="msg.content"
              class="cfa-chat-message"
              :class="['cfa-chat-message--' + msg.role, { 'hidden': !msg.content }]"
            >
              <VueMarkdown :source="msg.content" v-if="msg.role === 'ai' && msg.content" class="msg msg-ai"></VueMarkdown>
              <template class="msg msg-human" v-else>{{ msg.content }}</template>
            </div>
          </template>
          <div v-show="isThinking" class="cfa-chat-message cfa-chat-thinking">
            <Spinner :size="16" style="margin-right: 8px;"/>
            <span>Assistant is thinking{{ dots }}</span>
          </div>
        </div>
        <div class="cfa-chat-suggestions">
          <div v-for="s in suggestions" @click="sendMessage(s)" class="cfa-chat-suggestion">{{ s }}</div>
        </div>
        <footer class="cfa-chat-footer">
          <div class="cfa-chat-input-wrapper">
            <InputTextarea @keydown.enter="keyDownEnter" v-model="input" placeholder="Type a message..." style="font-size: 16px;"/>
            <div class="icon-wrapper">
              <IconSend class="icon-send" @click="sendMessage()" />
            </div>
          </div>
        </footer>
      </div>
    </transition>
  </div>
</template>


<script setup lang="ts">
import { computed, onBeforeMount, onMounted, ref, watch } from 'vue'
import { ChatToggle, CareFlowAssistantText, IconSend, InputTextarea, IconClose, Spinner } from '@/ui'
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
  display: flex;
  align-items: center;
  padding: 0 16px;
}

.cfa-chat-widget {
  position: fixed;
  bottom: 20px;
  right: 20px;
  font-family: inherit;
  z-index: 9999;
  textarea {
    font-family: inherit;
  }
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

.cfa-chat-window {
  width: 456px;
  height: 575px;
  max-height: 90vh;
  background: #fff;
  border-radius: 32px;
  box-shadow: 0px 4px 36.2px 0px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  
  &--mobile {
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    position: fixed;
    width: auto;
    height: auto;
    margin: 0;
    border-radius: 0;
    max-height: 100vh;
  }
}

.cfa-chat-header {
  background: var(--color-primary);
  color: white;
  padding: 12px 24px 12px 16px;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
  span{
    display: flex;
    align-items: center;
    font-size: 20px;
    svg{
      margin-right: 10px;
    }
  }
}

.cfa-chat-close {
  cursor: pointer;
}

.cfa-chat-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 10px 10px 0;
  overflow-y: auto;
  background: var(--color-white);
}
.cfa-chat-input-wrapper{
  border-radius: 71px;
  border: 1px solid var(--color-grey-light);
  width: 100%;
  display: flex;
  align-items: center;
  padding: 10px;
  textarea{
    flex: 1;
    border: none;
    outline: none;
    padding: 0 16px;
  }
  .icon-wrapper {
    background-color: var(--color-primary);
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    box-sizing: initial;
    position: relative;
    .icon-send {
      cursor: pointer;
      color: var(--color-white);
      position: absolute;
      top: 11px;
      left: -1px;
      height: 20px;
    }
  }
}

.cfa-chat-footer {
  display: flex;
  padding: 10px;
  align-items: center;
}

.cfa-chat-footer input {
  flex: 1;
  padding: 6px;
  font-size: 14px;
}

.cfa-chat-footer button {
  margin-left: 8px;
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 6px 12px;
  cursor: pointer;
}

.cfa-chat-body {
  :deep(a) {
    text-decoration: underline!important;
  }
}
</style>