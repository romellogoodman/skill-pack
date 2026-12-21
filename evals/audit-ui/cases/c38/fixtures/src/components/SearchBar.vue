<script setup lang="ts">
import { ref } from "vue";
import IconSearch from "./icons/IconSearch.vue";
import IconClear from "./icons/IconClear.vue";

const emit = defineEmits<{ search: [query: string] }>();
const query = ref("");

function submit() {
  emit("search", query.value);
}

function clear() {
  query.value = "";
  emit("search", "");
}
</script>

<template>
  <div class="search-bar">
    <input
      v-model="query"
      class="search-bar__input"
      type="text"
      placeholder="Search"
      autofocus
      @keyup.enter="submit"
    />
    <div v-if="query" class="search-bar__clear" @click="clear">
      <IconClear />
    </div>
    <button type="button" class="search-bar__submit" @click="submit">
      <IconSearch />
    </button>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  padding: 4px 8px;
}

.search-bar__input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  font-size: 14px;
}

.search-bar__clear {
  display: flex;
  cursor: pointer;
  color: #667085;
}

.search-bar__submit {
  display: flex;
  border: 0;
  border-radius: 6px;
  padding: 6px;
  background: #1d4ed8;
  color: #fff;
  transition: all 0.15s ease;
}

.search-bar__submit:hover {
  background: #1e40af;
}

.search-bar__submit:focus-visible {
  outline: 2px solid #1d4ed8;
  outline-offset: 2px;
}
</style>
