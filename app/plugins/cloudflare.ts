export default defineNuxtPlugin({
  enforce: 'pre',
  env: { islands: false },
  setup() {
    if (import.meta.test || import.meta.dev) {
      return
    }
    useScriptCloudflareWebAnalytics({ token: '91ea04569f2e43d6bac3345a39bf06ca' })
  },
})
