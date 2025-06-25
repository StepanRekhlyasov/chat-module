<template>
  <div class="toggle-wrapper" :class="{miniMode : store.isMiniMode} ">
    <div
      class="cfa-chat-hoverArea"
      @mouseenter="onHoverToggle"
      @mouseleave="onHoverLeave"
    >
      
      <transition name="cfa-chat-swoop">
          <div
            v-if="!isOpen"
            class="cfa-chat-toggle"
            :class="{isMenuOpen: isMenuOpen}"
          >
          <transition :name="store.isMobile ? 'cfa-chat-fade' : ''">
            <div
              class="cfa-chat-hover-menu-wrapper"
              :class="{'cfa-chat-hover-menu--mobile' : store.isMobile}"
              v-if="isMenuOpen && !isOpen"
              @click.self="isMenuOpen = false"
            >
              <div class="cfa-chat-hover-menu-list">
                <div @click="toggleChat" class="cfa-chat-hover-menu-item link"><IconWebChat :color="store.isMobile ? 'var(--color-white)' : 'var(--color-primary)'" style="width:24px"/>Web Chat</div>
                <div class="cfa-chat-hover-menu-item link"><a href="whatsup" target="_blank"><IconWhatsup :color="store.isMobile ? 'var(--color-white)' : 'var(--color-primary)'" style="width:24px"/>WhatsUp</a></div>
                <div class="cfa-chat-hover-menu-item link"><a href="facebook" target="_blank"><IconFacebook :color="store.isMobile ? 'var(--color-white)' : 'var(--color-primary)'"/>Facebook</a></div>
                <div v-if="store.isMobile" class="cfa-chat-hover-menu-cancel" @click="isMenuOpen = false">Cancel</div>
              </div>
            </div>
          </transition>
            <div class="cfa-chat-button" @click="toggleChat" v-if="!isOpen && !(store.isMobile && isMenuOpen)">
              <div class="cfa-chat-button-text"><IconAssistant/><span>Care Flow AI Assistant</span></div>
            </div>
          </div>
        </transition>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useWidgetStore } from '@/models'
import { IconAssistant, IconWhatsup, IconFacebook, IconWebChat } from '@/ui'


const isOpen = defineModel<boolean>('isOpen')
const isMenuOpen = defineModel<boolean>('isMenuOpen')
const store = useWidgetStore()


function toggleChat() {
  if(!store.isMobile){
    isOpen.value = !isOpen.value
    isMenuOpen.value = false
  } else if(!isMenuOpen.value) {
    isMenuOpen.value = !isMenuOpen.value
  } else {
    isOpen.value = !isOpen.value
    isMenuOpen.value = false
  }
}

function onHoverToggle() {
  if(!store.isMobile){
    isMenuOpen.value = true
  }
}
function onHoverLeave() {
  if(!store.isMobile){
    isMenuOpen.value = false
  }
}
</script>