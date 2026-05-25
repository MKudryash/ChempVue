<script setup>
import { onMounted, reactive } from 'vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const route = useRouter()

const user = reactive({
    name: 'Иванов Иван Иванович',
    avatar: '',
    rating: 72,
    confirmations: 15,
    skills: 8,
    recommendations: 3
})

async function LoadData() {
    try {
        var res = await fetch("http://localhost:5004/users/me", {
            headers: { 'Conten-Type': 'application/json', 'Authorization': "Bearer " + localStorage.getItem('token') }
        })
        var result = await res.json()
        if (result.success === true) {
            console.log(result)
            localStorage.setItem('userId', result.data.id)
            localStorage.getItem('userId')
            user.name = result.data.lastName
            user.rating = result.data.rating.competencyIndex
            user.confirmations = result.data.skills.length
            user.skills = result.data.skills.length
            user.recommendations = 3
        }
    } catch (error) {

    }
}
function getProfileEdit() {
    console.log('Редактировать профиль')
    route.push('/profileEdit')
}
function getConfirmations() {
    console.log('Подтверждения')
    route.push('/confirmations')
}
onMounted(LoadData)
</script>

<template>
    <div>
        <div>
            <div>{{ user.avatar ? '' : '👤' }}</div>
            <h2>{{ user.name }}</h2>
            <p>Рейтинг доверия: {{ user.rating }}%</p>
            <progress :value="user.rating" max="100"></progress>
        </div>

        <div>
            <span>Подтверждений: {{ user.confirmations }}</span>
            <span>Навыков: {{ user.skills }}</span>
            <span>Рекомендаций: {{ user.recommendations }}</span>
        </div>
        <div>
            <button @click="getProfileEdit">Редактировать профиль</button>
            <button @click="getConfirmations">Подтверждения</button>
            <button>Экспорт PDF</button>
        </div>
    </div>
</template>

<style scoped></style>