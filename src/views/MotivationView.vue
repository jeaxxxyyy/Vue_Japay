<script>
import { provide } from 'vue';

export default {
  data() {
    return {
      quote: 'God_will_provide<3',
      author: ''
    }
  },
  mounted() {
    fetch('https://api.quotable.io/random')
      .then(res => res.json())
      .then(data => {
        this.quote = data.content
        this.author = data.author
      })
  }
}
</script>

<template>
  <div class="text-center">
    <h2 class="mb-3">Daily Motivation</h2>
    <blockquote class="blockquote">
      "{{ quote }}"
      <footer class="blockquote-footer">{{ author }}</footer>
    </blockquote>
  </div>
</template>
