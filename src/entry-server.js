import { renderToString } from '@vue/server-renderer'
import { createPsimedApp } from './app'
import { makeServerRouter } from './router'

export async function render(url = '/') {
  const router = makeServerRouter()
  await router.push(url)
  await router.isReady()

  return renderToString(createPsimedApp(router))
}
