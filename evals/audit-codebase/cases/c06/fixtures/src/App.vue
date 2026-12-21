<script setup>
import { computed, onMounted, ref } from 'vue';
import BookList from './components/BookList.vue';
import DueBadge from './components/DueBadge.vue';
import HoldDialog from './components/HoldDialog.vue';
import { useHolds } from './composables/useHolds.js';
import { fetchBooks } from './lib/api.js';

const books = ref([]);
const loadError = ref('');
const pendingBook = ref(null);

const { holds, placeHold, cancelHold, daysLeft } = useHolds();
const heldIds = computed(() => holds.value.map((hold) => hold.bookId));

onMounted(async () => {
  try {
    books.value = await fetchBooks();
  } catch (error) {
    loadError.value = error.message;
  }
});

function confirmHold(branch) {
  placeHold(pendingBook.value, branch);
  pendingBook.value = null;
}
</script>

<template>
  <main class="page">
    <h1>Eastfield Library</h1>

    <section v-if="holds.length > 0">
      <h2>Your holds</h2>
      <ul>
        <li v-for="hold in holds" :key="hold.bookId" class="book">
          <div>
            <strong>{{ hold.title }}</strong> at {{ hold.branch }}
            <div><DueBadge :collect-by="hold.collectBy" :days-left="daysLeft(hold)" /></div>
          </div>
          <button type="button" @click="cancelHold(hold.bookId)">Cancel hold</button>
        </li>
      </ul>
    </section>

    <h2>Catalogue</h2>
    <p v-if="loadError" role="alert">{{ loadError }}</p>
    <BookList v-else :books="books" :held-ids="heldIds" @request-hold="pendingBook = $event" />

    <HoldDialog
      :open="pendingBook !== null"
      :book="pendingBook"
      @close="pendingBook = null"
      @confirm="confirmHold"
    />
  </main>
</template>
