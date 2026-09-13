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
  hadExperience: false,
  applyReason: '',
  grade: 1,
  experience: '',
  direction: '',
})

const { handleSubmit, isLoading } = useSubmitForm(form, emailCode)

async function sendEmailCode() {
  console.log('form.email', form.email);
  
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


</script>

<template>
  <div
    class="container flex-grow px-4 flex flex-col-reverse sm:px-0 sm:grid sm:grid-cols-3 sm:space-x-4"
  >
    <div class="form sm:col-span-2">
      <Form
        :onSubmit="handleSubmit"
        class="space-y-4 bg-white"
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
          <BaseInput v-model="emailCode" name="emailCode" rules="required" label="QQ邮箱验证码" type="text" />
          <button type="button" :disabled="codeSending || codeCountdown > 0" class="submit" @click="sendEmailCode" style="display: flex;align-items: center;justify-content: center;height: 50px;margin-top: 35px;letter-spacing: 3px;">
            {{ codeCountdown > 0 ? `${codeCountdown}秒后重试` : codeSending ? '发送中...' : '获取验证码' }}
          </button>
        </div>
        <BaseCheckbox
          v-model="form.hadExperience"
          :name="'hadExperience'"
          :label="'我有编程基础'"
        />
        <BaseTextarea
          v-model="form.experience"
          v-if="form.hadExperience"
          :name="'experience'"
          :label="'聊聊你学过的东西，以及用来做过哪些有趣的事'"
        />
        <BaseTextarea
          v-model="form.applyReason"
          :rules="'required'"
          :name="'applyReason'"
          :label="'说说你为什么想加入软件部'"
        />
       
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
    </div>
    <div class="col-span-1">
      <div
        class="bg-white mt-4 sm:mt-0 sm:relative sm:top-32 rounded-lg text-gray-600 p-6 space-y-2"
      >
        <h4 class="text-xl font-medium">注意事项：</h4>
        <ul class="list-disc pl-4 space-y-2">
          <li>报名表可以让我们对你有个大概的了解，请务必如实认真填写。</li>
          <li>
            如果你有不错的编程基础，并且已经开发了自己的软件，可以主动联系管理员进入特招流程。
          </li>
          <li>遇到如提交不了等其他问题，请到群里联系管理员反馈。</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style>
@import '~/style/apply-form.css';
</style>
