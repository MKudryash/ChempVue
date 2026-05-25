<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const mode = ref('login')

const form = reactive({
  email: 's@s.ru', password: 'string', surname: '', firstname: '', middlename: ''
})
const erroe = ref('')

async function sendData() {
  let url = 'http://localhost:5004'
  let body = []
  console.log(mode)
  if (mode.value === 'register') {
    if (form.password.lenght < 8)
      erroe.value = 'Пароль не мение 8 смволов'
    url += "/auth/register"
    body = {
      email: form.email, password: form.password, lastName: form.surname, firstname: form.firstname, middlename: form.middlename
    }
  }
  else {
    url += "/auth/login"
    body = {
      email: form.email, password: form.password
    }
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json' }
    })

    const data = await res.json()
    console.log(data)
    if (data.success === true) {
      console.log('Успешно')
      localStorage.setItem('token', data.data.accessToken)

      console.log(localStorage.getItem('token'))
      console.log(localStorage.getItem('userId'))
      router.push('/profile')
    }
    else {
      erroe.value = "Невернные даннык"
      console.log(data.message)
    }

  } catch (error) {
    console.log(error)
  }
}
function switchMode(m) {
  mode.value = m
  console.log(m)
}
</script>

<template>
  <div>
    <button @click="switchMode('login')">loggin</button>
    <button @click="switchMode('register')">register</button>
    <form @submit.prevent="sendData()">
      <div v-if="mode === 'register'">
        <input placeholder="Email" v-model="form.surname" required></input>
        <input placeholder="firstname" v-model="form.firstname" required></input>
        <input placeholder="middlename" v-model="form.middlename" required></input>
      </div>
      <input placeholder="Email" v-model="form.email" required></input>
      <input placeholder="password" v-model="form.password" required></input>
      <button type="submit">{{ mode === 'login' ? 'signIn' : 'sifnUp' }}</button>
    </form>

    <div v-if="erroe">{{ erroe }}</div>


    <button @click=" erroe.value = 'будет доступна позднее'">Google</button>
    <button @click=" erroe.value = 'будет доступна позднее'">Github</button>
    <button @click=" erroe.value = 'будет доступна позднее'">Забыли пароль?</button>
  </div>
</template>

<style scoped></style>