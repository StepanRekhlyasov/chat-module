<template>
  <textarea 
    class="cfa-chat-textarea" 
    v-model="value" 
    :placeholder="placeholder" 
    v-bind="$attrs"
    rows="1"
    name="cfa-chat-textarea"
  />
</template>
<script setup lang="ts">
import { watch } from 'vue';

defineProps({
  placeholder: {
    type: String,
    default: 'Enter',
  },
});
const value = defineModel<string>();
watch(value, () => {
  (document.querySelectorAll("textarea.cfa-chat-textarea") as NodeListOf<HTMLTextAreaElement>).forEach(function(textarea) {
    setTimeout(() => {
      textarea.style.height = textarea.scrollHeight + "px";
      textarea.style.height = "auto";
      textarea.style.height = (textarea.scrollHeight > 84 ? 84 : textarea.scrollHeight )+ "px";
    }, 0);
  });
});
</script>
<style scoped lang="scss">
  .cfa-chat-textarea {
    width: 100%;
    resize: none;
    border: none;
    outline: none;
    font-size: 16px;
    line-height: 24px;
  }
</style>