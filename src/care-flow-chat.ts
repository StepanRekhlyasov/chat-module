import { createApp } from 'vue'
import Chat from './app/Chat.vue'
import { useWidgetStore, type Params } from '@/models'
import { createPinia } from 'pinia'
// @ts-ignore
import './app/assets/main.scss'

function initWidget(params?: Params) {
  // Prevent double init
  if ((window as any).CareFlowChatIsInit) {
    const containerId = 'widget-chat-root'
    document.getElementById(containerId)?.remove()
  }
  const containerId = 'widget-chat-root'
  if (!document.getElementById(containerId)) {
    const container = document.createElement('div')
    container.id = containerId
    document.body.appendChild(container)
    const app = createApp(Chat)
    app.use(createPinia())
    app.mount(`#${containerId}`)

    //init store
    const getParams = getScriptQueryParams()
    params = {...params, cfa_practitioner_uid: getParams?.get('cfa_practitioner_uid') || undefined}
    const store = useWidgetStore()
    store.initStore(params)
  }

  // Set flag to avoid reinit
  ;(window as any).CareFlowChatIsInit = true
}

// Expose to global
;(window as any).CareFlowChat = {
  initWidget,
}

// Auto-init if desired
window.addEventListener('load', ()=>{
  if((window as any).CareFlowChatIsInit) return
  initWidget()
})

function getScriptQueryParams(): URLSearchParams | null {
  const scripts = document.getElementsByTagName('script')
  const currentScript = Array.from(scripts).find(script =>
    script.src.includes('care-flow-chat')
  )
  if (!currentScript) return null

  const url = new URL(currentScript.src)
  return url.searchParams
}