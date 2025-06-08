import { defineStore } from 'pinia';
import { camelToKebab } from '@/helpers'
import { ref } from 'vue';

export type Params = {
  colors?: Record<string, string>,
  miniMode?: boolean,
  position?: {
    top?: string,
    left?: string,
    right?: string,
    bottom?: string
<<<<<<< HEAD
  },
  cfa_practitioner_uid?: string
=======
  }
>>>>>>> e3ed787 (sync)
}

export const useWidgetStore = defineStore('widget', () => {
  const isMobile = ref(false)
  const isMiniMode = ref(false)
  function initStore(parameters?: Params){
<<<<<<< HEAD
    if(parameters?.cfa_practitioner_uid){
      localStorage.setItem('cfa_practitioner_uid', parameters.cfa_practitioner_uid)
    }
=======
>>>>>>> e3ed787 (sync)
    if(parameters?.colors){
      setColors(parameters.colors)
    }
    if(parameters?.miniMode){
      isMiniMode.value = parameters.miniMode
    }
    if(parameters?.position){
      const { top, left, right, bottom } = parameters.position
      if(top) document.documentElement.style.setProperty('--cfa-position-top', top)
      if(left) document.documentElement.style.setProperty('--cfa-position-left', left)
      if(right) document.documentElement.style.setProperty('--cfa-position-right', right)
      if(bottom) document.documentElement.style.setProperty('--cfa-position-bottom', bottom)
    }
  }
  function setColors(colors: Record<string, string>){
    for (const [key, value] of Object.entries(colors)) {
      document.documentElement.style.setProperty(`--color-${camelToKebab(key)}`, value)
    }
  }

  return {
    isMiniMode,
    initStore,
    isMobile
  }
});