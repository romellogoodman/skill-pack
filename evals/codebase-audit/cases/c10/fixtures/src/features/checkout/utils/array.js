export function first(list) {
  return list[0];
}

export function last(list) {
  return list[list.length - 1];
}

export function isEmpty(list) {
  return list.length === 0;
}

export function sum(list, pick) {
  return list.reduce((total, item) => total + pick(item), 0);
}
