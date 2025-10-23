<script setup>
import { ref } from 'vue'
const title = ref('')
const subject = ref('')
const deadline = ref('')
const emit = defineEmits(['add-task'])

function submitForm() {
  if (!title.value || !subject.value) return
  const newTask = {
    id: Date.now(),
    title: title.value,
    subject: subject.value,
    deadline: deadline.value,
    completed: false
  }
  emit('add-task', newTask)
  title.value = ''
  subject.value = ''
  deadline.value = ''
}
</script>

<template>
  <form @submit.prevent="submitForm" class="row g-2 mb-4">
    <div class="col-md-4">
      <input v-model="title" class="form-control" placeholder="Task Title" />
    </div>
    <div class="col-md-4">
      <input v-model="subject" class="form-control" placeholder="Subject" />
    </div>
    <div class="col-md-3">
      <input v-model="deadline" type="date" class="form-control" />
    </div>
    <div class="col-md-1">
      <button class="btn btn-success w-100">Add</button>
    </div>
  </form>
</template>
