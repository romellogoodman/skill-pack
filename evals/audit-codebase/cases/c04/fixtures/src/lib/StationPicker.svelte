<script>
  let { stations, value, onselect } = $props();
</script>

<label>
  Station
  <select {value} onchange={(event) => onselect(event.currentTarget.value)}>
    {#each stations as station (station.id)}
      <option value={station.id}>{station.name}</option>
    {/each}
  </select>
</label>
