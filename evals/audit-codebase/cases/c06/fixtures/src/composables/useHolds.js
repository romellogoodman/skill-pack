import { ref, watch } from 'vue';
import { addDays } from 'date-fns';

const STORAGE_KEY = 'shelfmark:holds';
const HOLD_DAYS = 10;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const holds = ref(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));

watch(
  holds,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  },
  { deep: true },
);

function daysBetween(from, to) {
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);
  const end = new Date(to);
  end.setHours(0, 0, 0, 0);
  return Math.round((end.getTime() - start.getTime()) / MS_PER_DAY);
}

export function useHolds() {
  function placeHold(book, branch) {
    const now = new Date();
    holds.value.push({
      bookId: book.id,
      title: book.title,
      branch,
      placedAt: now.toISOString(),
      collectBy: addDays(now, HOLD_DAYS).toISOString(),
    });
  }

  function cancelHold(bookId) {
    holds.value = holds.value.filter((hold) => hold.bookId !== bookId);
  }

  function daysLeft(hold) {
    return daysBetween(new Date(), hold.collectBy);
  }

  return { holds, placeHold, cancelHold, daysLeft };
}
