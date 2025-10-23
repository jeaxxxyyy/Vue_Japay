<script setup>
defineProps(['tasks'])
const emit = defineEmits(['delete-task', 'update-task'])

function toggleCompletion(index) {
  const updated = { ...tasks[index], completed: !tasks[index].completed }
  emit('update-task', index, updated)
}
</script>

<template>
  <div>
    <h4 class="mb-3">Your Tasks</h4>
    <ul class="list-group">
      <li
        v-for="(task, index) in tasks"
        :key="task.id"
        class="list-group-item d-flex justify-content-between align-items-center"
        :class="{ 'list-group-item-success': task.completed }"
      >
        <div>
          <strong>{{ task.title }}</strong> — {{ task.subject }}
          <small class="text-muted d-block">Due: {{ task.deadline || 'No deadline' }}</small>
        </div>
        <div>
          <button @click="toggleCompletion(index)" class="btn btn-sm btn-info me-2">
            {{ task.completed ? 'Undo' : 'Done' }}
          </button>
          <button @click="emit('delete-task', index)" class="btn btn-sm btn-danger">
            Delete
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
