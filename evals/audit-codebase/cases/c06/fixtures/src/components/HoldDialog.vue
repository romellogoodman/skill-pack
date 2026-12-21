<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';

const props = defineProps({
  open: { type: Boolean, required: true },
  book: { type: Object, default: null },
});
const emit = defineEmits(['close', 'confirm']);

const BRANCHES = ['Eastfield Central', 'Millgate', 'Canal Road'];

const panel = ref(null);
const branch = ref(BRANCHES[0]);
let previouslyFocused = null;

function focusableElements() {
  return Array.from(
    panel.value.querySelectorAll('button, select, input, a[href], [tabindex]:not([tabindex="-1"])'),
  );
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    emit('close');
    return;
  }
  if (event.key !== 'Tab') return;

  const elements = focusableElements();
  const first = elements[0];
  const last = elements[elements.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function release() {
  document.body.style.overflow = '';
  document.removeEventListener('keydown', onKeydown);
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      previouslyFocused = document.activeElement;
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', onKeydown);
      await nextTick();
      focusableElements()[0]?.focus();
    } else {
      release();
      previouslyFocused?.focus();
    }
  },
);

onBeforeUnmount(release);
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="overlay" @click.self="emit('close')">
      <div ref="panel" class="panel" role="dialog" aria-modal="true" aria-labelledby="hold-title">
        <h2 id="hold-title">Place a hold on {{ book.title }}</h2>
        <label>
          Collect from
          <select v-model="branch">
            <option v-for="name in BRANCHES" :key="name">{{ name }}</option>
          </select>
        </label>
        <div class="panel-actions">
          <button type="button" @click="emit('close')">Cancel</button>
          <button type="button" @click="emit('confirm', branch)">Place hold</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
