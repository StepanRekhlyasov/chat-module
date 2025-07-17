<template>
  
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
</template>
<script setup lang="ts">
import { useWidgetStore } from '@/models'
import { IconWhatsup, IconFacebook, IconWebChat } from '@/ui'
import { defineModel } from 'vue' 
import { ref } from 'vue'
const isMenuOpen = defineModel<boolean>('isMenuOpen')
const store = useWidgetStore()
const isOpen = ref(false) 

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

</script>
<style scoped lang="scss">
  .cfa-chat-hover-menu{
  &-wrapper{
    background-color: var(--color-primary-super-light);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-direction: column;
    overflow: hidden;
    bottom: 40px;
    width: 100%;
    z-index: 1;
    &::after{
      content: "";
      display: block;
      left: 0;
      position: absolute;
      right: -20px;
      bottom: -80px;
      height: 85px;
    }
  }
  &-item{
    border-bottom: 1px solid var(--color-primary-light);
    a, &.link {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      color: var(--color-primary);
      text-decoration: none;
      font-size: 20px;
      margin-bottom: 5px;
      // height: 40px;
      &:hover{
        text-decoration: underline;
      }
      svg {
        margin-right: 10px;
      }
    }
    cursor: pointer;
    padding: 5px;
  }
  &-list{
    background-color: var(--color-primary-super-light);
    width: 100%;
  }
  &--mobile{
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    z-index: 99999;
    background-color: #00000050;
    padding: 0;
    position: fixed;
    width: 100%;
    border-radius: 0;
    .cfa-chat-hover-menu-item {
      background-color: var(--color-primary);
      color: var(--color-white);
      border-radius: 8px;
      margin: 10px;
      a, &.link {
        height: 40px;
        font-size: 24px;
        color: var(--color-white);
        text-decoration: none;
        display: flex;
        align-items: center;
        justify-content: center;
        svg {
          margin-right: 10px;
        }
      }
    }
    .cfa-chat-hover-menu-cancel {
      height: 40px;
      font-size: 24px;
      border-radius: 8px;
      outline: none;
      border: 1px solid var(--color-primary);
      color: var(--color-primary);
      margin: 0 10px 10px;
      width: calc(100% - 20px);
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
.cfa-chat-hoverArea {
  bottom: 0;
  cursor: pointer;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
  z-index: 4;
}
</style>