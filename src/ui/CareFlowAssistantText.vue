<template>
<div class="cfa-chat-button-text" :class="{'cfa-chat-button-text--light': theme === 'light', 'cfa-chat-button-text--dark': theme === 'dark'}">
  <img src="@/app/assets/images/IconAssistant.png" alt="Assistant Icon" />
  <div class="cfa-chat-button-text-content">
    <span>Care Flow AI Assistant</span>
    <span class="online-status">Online</span>
  </div>
</div>
</template>
<script setup lang="ts">
  defineProps<{
    theme?: 'light' | 'dark' 
  }>()
</script>
<style scoped lang="scss">

.cfa-chat-button-text-content{
  margin-left: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  font-size: 16px;
  font-weight: 600;
  .online-status {
    font-size: 12px;
    color: var(--color-transparent-background);
    font-weight: 400;
    &::before {
      content: '';
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--color-primary);
      margin-right: 5px;
    }
  }
 
}
.cfa-chat-button-text {
  display: flex;
  align-items: center;
  white-space: nowrap;
   &--light {
    .cfa-chat-button-text-content {
      color: var(--color-white);
      .online-status {
        color: var(--color-white);
        &::before { 
          background-color: var(--color-white);
        }
      }
    }
  }
}
</style>