<script>
  import { formatHeight, formatTime } from './format.js';

  let { tides } = $props();
</script>

<table>
  <thead>
    <tr>
      <th scope="col">Time</th>
      <th scope="col">Tide</th>
      <th scope="col">Height</th>
    </tr>
  </thead>
  <tbody>
    {#each tides as tide (tide.time)}
      <tr>
        <td>{formatTime(tide.time)}</td>
        <td>{tide.type === 'high' ? 'High' : 'Low'}</td>
        <td>{formatHeight(tide.height)}</td>
      </tr>
    {/each}
  </tbody>
</table>
