<script setup>
defineProps({
  books: { type: Array, required: true },
});
</script>

<template>
  <table class="legacy-shelf">
    <thead>
      <tr>
        <th>Title</th>
        <th>Author</th>
        <th>Shelf</th>
        <th>Copies</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="book in books" :key="book.id">
        <td>{{ book.title }}</td>
        <td>{{ book.author }}</td>
        <td>{{ book.shelfmark }}</td>
        <td>{{ book.copiesAvailable }} / {{ book.copies }}</td>
      </tr>
    </tbody>
  </table>
</template>
