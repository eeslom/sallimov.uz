<script lang="ts" setup>
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'

const { $gsap } = useNuxtApp()

const formEl = ref(null)

const schema = toTypedSchema(z.object({
  name: z.string().min(1, $t('contact.error.min')),
  message: z.string().min(1, $t('contact.error.min')),
}))

const { handleSubmit, resetForm, defineField, errors, isSubmitting } = useForm({
  validationSchema: schema,
  initialValues: {
    name: '',
    message: '',
  },
})

const [name, nameAttrs] = defineField('name')
const [message, messageAttrs] = defineField('message')

const submit = handleSubmit(async (values) => {
  await useFetch('/api/contact', {
    method: 'POST',
    body: values,
  })

  resetForm()
})

onMounted(() => {
  $gsap.from(formEl.value, {
    width: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: formEl.value,
      start: '30% bottom',
    },
  })
})
</script>

<template>
  <section id="contact" class="flex items-center justify-center relative h-dvh">
    <div class="op-20 h-full w-full left-0 top-0 absolute -z-10">
      <img src="/images/contact_bg.jpg" alt="bg" class="h-full w-full object-cover object-center">
    </div>

    <div class="flex flex-col max-w-600px w-full items-center">
      <h3 text-2xl font-semibold text-center sm:text-3xl>
        {{ $t('nav.contact') }}
      </h3>

      <form ref="formEl" autocomplete="off" class="mx-auto mt-5 p-2 flex flex-col gap-8 max-w-4xl w-full backdrop-blur-xs sm:backdrop-blur-none" @submit.prevent="submit">
        <div mt-2>
          <label for="name" class="sr-only">{{ $t('contact.name') }}</label>
          <input v-model="name" type="text" inp w-full :placeholder="$t('contact.name')" :class="{ 'border-red-500 placeholder-red-500': errors.name }" name="name" v-bind="nameAttrs">
        </div>

        <div>
          <label for="message" class="sr-only">{{ $t('contact.message') }}</label>
          <textarea v-model="message" name="message" inp w-full resize-none :class="{ 'border-red-500 placeholder-red-500': errors.message }" :placeholder="$t('contact.message')" v-bind="messageAttrs" />
        </div>

        <button type="submit" :disabled="isSubmitting" mt-4 btn w-full>
          {{ $t('contact.submit') }}
          <span v-if="isSubmitting" class="i-svg-spinners-90-ring-with-bg" />
        </button>
      </form>
    </div>
  </section>
</template>
