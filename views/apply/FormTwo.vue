<script setup lang="ts">
import { useToast } from 'vue-toastification'
import { Form } from 'vee-validate'
import { FormModel } from '~~/types'



const emailCode = ref('')
const codeSending = ref(false)
const codeCountdown = ref(0)
const toast = useToast()
let countdownTimer: ReturnType<typeof setInterval> | undefined


const form = reactive<FormModel>({
  studentId: '',
  name: '',
  qq: '',
  email: '',
  hadExperience: true,
  applyReason: '',
  grade: 2,
  experience: '',
  direction: '',
})

const { isLoading, handleSubmit } = useSubmitForm(form, emailCode)

async function sendEmailCode() {
  if (!/^[^\s@]+@qq\.com$/i.test(form.email)) {
    toast.warning('请先填写有效的 QQ 邮箱！')
    return
  }
  codeSending.value = true
  try {
    await $fetch('/api/send-email-code', { method: 'POST', body: { email: form.email } })
    toast.success('验证码已发送，请查收 QQ 邮箱！')
    codeCountdown.value = 60
    countdownTimer = setInterval(() => {
      codeCountdown.value -= 1
      if (codeCountdown.value <= 0 && countdownTimer) clearInterval(countdownTimer)
    }, 1000)
  } catch (error: any) {
    toast.error(error?.data?.statusMessage || '验证码发送失败，请稍后重试')
  } finally {
    codeSending.value = false
  }
}

const directionOptions = [
  {
    name: 'Web 开发',
    value: 'web',
  },
  {
    name: '游戏开发',
    value: 'game',
  },
  {
    name: '人工智能',
    value: 'ai',
  },
  {
    name: '移动开发',
    value: 'mobile',
  },
]


</script>

<template>
  <div
    class="container flex-grow px-4 flex flex-col-reverse sm:px-0 sm:grid sm:grid-cols-3 sm:space-x-4"
  >
    <Form
      :onSubmit="handleSubmit "
      class="space-y-4 form"
    >
      <div class="input-row">
        <BaseInput
          v-model="form.studentId"
          :name="'studentId'"
          :rules="'required'"
          class="col-span-1"
          :label="'学号'"
          :type="'number'"
        />
        <BaseInput
          v-model="form.name"
          :rules="'required|name'"
          :name="'name'"
          :label="'姓名'"
          :type="'text'"
        />
      </div>
      <div class="input-row">
        <BaseInput
          v-model="form.qq"
          :name="'qq'"
          :rules="'required'"
          :label="'QQ'"
          class="col-span-1"
          :type="'number'"
        />
        <BaseInput
          v-model="form.email"
          :rules="'required|email'"
          :name="'email'"
          :label="'邮箱'"
          :type="'text'"
        />
      </div>
      <div class="input-row">
        <BaseSelect
          v-model="form.direction"
          :name="'direction'"
          :rules="'required'"
          :label="'方向'"
          :options="directionOptions"
        />
      </div>
      <BaseTextarea
        v-model="form.experience"
        :rules="'required'"
        :name="'experience'"
        :label="'聊聊你学过的东西，以及参与过的项目'"
      />
      <BaseTextarea
        v-model="form.applyReason"
        :rules="'required'"
        :name="'applyReason'"
        :label="'说说你为什么想加入软件部'"
      />
      
      <div class="input-row">
        <BaseInput v-model="emailCode" name="emailCode" rules="required" label="QQ邮箱验证码" type="text" />
        <button type="button" :disabled="codeSending || codeCountdown > 0" class="submit" @click="sendEmailCode" style="display: flex;align-items: center;justify-content: center;margin-top: 35px;height: 50px;letter-spacing: 3px;">
          {{ codeCountdown > 0 ? `${codeCountdown}秒后重试` : codeSending ? '发送中...' : '获取验证码' }}
        </button>
      </div>
      <button
        :class="{ loading: isLoading }"
        :disabled="isLoading"
        class="submit flex items-center"
      >
        <BaseLoading
          v-if="isLoading"
          class="mr-1"
        />
        提交报名表
      </button>
    </Form>
    <div class="col-span-1">
      <div
        class="bg-white mt-4 sm:mt-0 sm:relative sm:top-32 rounded-lg text-gray-600 p-6 space-y-2"
      >
        <h4 class="text-xl font-medium">注意事项：</h4>
        <ul class="list-disc pl-4 space-y-2">
          <li>
            报名表的信息尤为关键，这是我们决定是否给你发送面试邮件的重要依据。
          </li>
          <li>面试会在每个月的第三周周末进行。</li>
          <li>发送面试邮件之后会在群里发通知。</li>
          <li>遇到如提交不了等其他问题，请到群里联系管理员反馈。</li>
        </ul>
      </div>
    </div>
  </div>
</template>
