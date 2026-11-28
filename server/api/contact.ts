export default defineEventHandler(async (event) => {
  const TOKEN = useRuntimeConfig(event).botToken
  const payload = await readBody(event)

  const message = `📥 Yangi xabar keldi 📬

👤 Full name: ${payload?.name}
💬 Message: ${payload.message}`

  const res = await $fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    body: {
      text: message,
      chat_id: 7377076860,
    },
  })
  return { ok: res.ok }
})
