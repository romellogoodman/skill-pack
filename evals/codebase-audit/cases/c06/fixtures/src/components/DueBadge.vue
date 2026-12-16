<script setup>
import moment from 'moment';

const props = defineProps({
  collectBy: { type: String, required: true },
  daysLeft: { type: Number, required: true },
});
</script>

<template>
  <span class="due" :class="{ 'due--soon': props.daysLeft <= 2 }">
    Collect by {{ moment(props.collectBy).format('D MMM') }}
    ({{ props.daysLeft }} {{ props.daysLeft === 1 ? 'day' : 'days' }} left)
  </span>
</template>
