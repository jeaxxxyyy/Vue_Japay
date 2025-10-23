<script setup>
import { ref, onMounted } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import TaskList from '../components/TaskList.vue'

const tasks = ref([])

onMounted(() => {
  const stored = localStorage.getItem('tasks')
  if (stored) tasks.value = JSON.parse(stored)
})

function addTask(newTask) {
  tasks.value.push(newTask)
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

function deleteTask(index) {
  tasks.value.splice(index, 1)
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

function updateTask(index, updated) {
  tasks.value[index] = updated
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}
</script>

<template>
  <div>
    <h1 class="mb-4 text-center">StudyBuddy Dashboard</h1>
    <TaskForm @add-task="addTask" />
    <TaskList :tasks="tasks" @delete-task="deleteTask" @update-task="updateTask" />
  </div>
</template>
