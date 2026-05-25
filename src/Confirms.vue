<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const API = 'http://localhost:5004'
const token = () => localStorage.getItem('token')
const headers = { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }

const userId = parseInt(localStorage.getItem('userId'))

const items = ref([])
const filter = ref('all')
const modal = ref(null)

async function load() {
    try {
        const res = await fetch(`${API}/confirmations/me`, { headers })
        const data = await res.json()
        console.log(data)
        console.log(userId)
        if (data.success)
            items.value = data.data.items
        console.log(items.value)
    } catch (e) { console.log(e) }
}

const timer = setInterval(load, 30000)
onMounted(load)
onUnmounted(() => clearInterval(timer))

// Фильтрация
const filtered = computed(() => {
    if (filter.value === 'all') return items.value
    return items.value.filter(i => i.status === filter.value)
})

// Действия
async function confirm(id) {
    if (!window.confirm('Вы уверены? ')) return
    await fetch(`${API}/confirmations/${id}/accept`, { method: 'POST', headers })
    await load()
}
async function reject(id) {
    if (!window.confirm('Вы уверены? ')) return
    await fetch(`${API}/confirmations/${id}/reject`, { method: 'POST', headers })
    await load()
}
async function revoke(id) {
    if (!window.confirm('Вы уверены? Это отзовёт подтверждение.')) return
    if (!window.confirm('Подтвердите ещё раз — действие необратимо.')) return
    await fetch(`${API}/confirmations/${id}/revoke`, { method: 'POST', headers })
    await load()
}

const statusLabel = { pending: 'Ожидает', accepted: 'Подтверждено', rejected: 'Отклонено' }
</script>

<template>
    <div>
        <h2>Подтверждения</h2>

        <!-- Фильтры -->
        <div>
            <button @click="filter = 'all'">Все</button>
            <button @click="filter = 'pending'">Ожидают</button>
            <button @click="filter = 'accepted'">Подтверждены</button>
        </div>

        <!-- Пусто -->
        <p v-if="filtered.length === 0">У вас нет активных запросов на подтверждение.</p>

        <!-- Таймлайн -->
        <div v-for="item in filtered" :key="item.id">
            <div>
                <!-- Текст -->
                <span>
                    Коллега {{ item.requesterName }} запросил подтверждение
                    {{ item.technology }} {{ item.skillLevel }}/10
                    ({{ new Date(item.createdAt).toLocaleDateString('ru') }})
                </span>


                <!-- Кнопки входящего -->
                <template v-if="item.status === 'pending'">
                    <button @click="confirm(item.id)">Подтвердить</button>
                    <button @click="reject(item.id)">Отклонить</button>
                    <button @click="modal = item">Просмотр деталей</button>
                </template>

                <!-- Отозвать подтверждённое -->
                <button v-if="item.status === 'accepted' && item.targetId === userId" @click="revoke(item.id)">
                    Отозвать
                </button>
            </div>
        </div>

        <!-- Модальное окно -->
        <div v-if="modal" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.4)">
            <div style="background:#fff;">
                <h3>{{ modal.skill }} {{ modal.level }}/10</h3>
                <p>{{ modal.description ?? 'Описание не указано' }}</p>
                <button @click="modal = null">Закрыть</button>
            </div>
        </div>
    </div>
</template>

<style scoped></style>