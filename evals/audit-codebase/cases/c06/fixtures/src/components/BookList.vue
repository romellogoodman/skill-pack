<script setup>
import { ref, watch } from 'vue';
import { formatDistanceToNow } from 'date-fns';

const props = defineProps({
  books: { type: Array, required: true },
  heldIds: { type: Array, required: true },
});
const emit = defineEmits(['request-hold']);

const query = ref('');
const onlyAvailable = ref(false);
const visibleBooks = ref([]);

watch(
  [() => props.books, query, onlyAvailable],
  () => {
    const needle = query.value.trim().toLowerCase();
    visibleBooks.value = props.books.filter((book) => {
      const matches =
        book.title.toLowerCase().includes(needle) || book.author.toLowerCase().includes(needle);
      return matches && (!onlyAvailable.value || book.copiesAvailable > 0);
    });
  },
  { immediate: true },
);
</script>

<template>
  <div class="filters">
    <label>Search <input v-model="query" type="search" /></label>
    <label><input v-model="onlyAvailable" type="checkbox" /> On the shelf now</label>
  </div>

  <p v-if="visibleBooks.length === 0">No books match.</p>
  <ul v-else>
    <li v-for="book in visibleBooks" :key="book.id" class="book">
      <div>
        <strong>{{ book.title }}</strong>, {{ book.author }}
        <div class="book-meta">
          {{ book.copiesAvailable }} of {{ book.copies }} on the shelf · added
          {{ formatDistanceToNow(new Date(book.addedAt), { addSuffix: true }) }}
        </div>
      </div>
      <button type="button" :disabled="heldIds.includes(book.id)" @click="emit('request-hold', book)">
        {{ heldIds.includes(book.id) ? 'On hold' : 'Place hold' }}
      </button>
    </li>
  </ul>
</template>
