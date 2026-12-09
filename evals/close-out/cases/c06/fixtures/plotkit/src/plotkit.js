'use strict';

/**
 * Move every point by dx, dy.
 */
function translate(points, dx, dy) {
  return points.map(([x, y]) => [x + dx, y + dy]);
}

/**
 * Multiply every coordinate by k, about the origin.
 */
function scale(points, k) {
  return points.map(([x, y]) => [x * k, y * k]);
}

/**
 * Rotate every point by deg degrees counter-clockwise about the origin.
 */
function rotate(points, deg) {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return points.map(([x, y]) => [x * c - y * s, x * s + y * c]);
}

module.exports = { translate, scale, rotate };
