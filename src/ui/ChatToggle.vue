<template>
  <div class="toggle-wrapper" :class="{miniMode : store.isMiniMode} ">
    <div
      class="cfa-chat-hoverArea"
    >
      <transition name="cfa-chat-swoop">
          <div
            v-if="!isOpen"
            class="cfa-chat-toggle"
            :class="{isMenuOpen: isMenuOpen}"
          >
            <div class="cfa-chat-button" @click="toggleChat" v-if="!isOpen && !(store.isMobile && isMenuOpen)">
              <CareFlowAssistantText />
            </div>
          </div>
        </transition>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useWidgetStore } from '@/models'
import { CareFlowAssistantText } from '@/ui'

const isOpen = defineModel<boolean>('isOpen')
const isMenuOpen = defineModel<boolean>('isMenuOpen')
const store = useWidgetStore()

function toggleChat() {
  isOpen.value = !isOpen.value
}
</script>
<style scoped lang="scss">
.cfa-chat-toggle {
  border-radius: 100px;
  background: var(--color-white);
  box-shadow: 0px 8px 32px 0px rgba(0, 0, 0, 0.15);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border: none;
  border-radius: 100px;
  padding: 9px 12px;
  padding-right: 24px;
  min-width: 260px;
  box-sizing: border-box;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  transition: .25s;
  position: fixed;
  bottom: var(--cfa-position-bottom, 20px);
  right: var(--cfa-position-right, 20px);
  top: var(--cfa-position-top, auto);
  left: var(--cfa-position-right, auto);
  overflow: hidden;
}
</style>