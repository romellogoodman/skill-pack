<script>
  import StationPicker from './lib/StationPicker.svelte';
  import TideTable from './lib/TideTable.svelte';
  import { formatHeight, formatTime } from './lib/format.js';
  import { stations } from './lib/stations.js';
  import { fetchTides, nextHighTide } from './lib/tides.js';

  const STORAGE_KEY = 'tidewatch:station';

  const saved = localStorage.getItem(STORAGE_KEY);
  const initialId = stations.some((station) => station.id === saved) ? saved : stations[0].id;

  let stationId = $state(initialId);
  let tides = $state([]);
  let loadedAt = $state(Date.now());
  let status = $state('loading');
  let aboutDialog;
  let controller;

  const nextHigh = $derived(nextHighTide(tides, loadedAt));

  async function load(id) {
    controller?.abort();
    controller = new AbortController();
    status = 'loading';

    try {
      tides = await fetchTides(id, controller.signal);
      loadedAt = Date.now();
      status = 'ready';
    } catch (error) {
      if (error.name !== 'AbortError') status = 'error';
    }
  }

  function selectStation(id) {
    stationId = id;
    localStorage.setItem(STORAGE_KEY, id);
    load(id);
  }

  load(initialId);
</script>

<main>
  <h1>Tidewatch</h1>
  <StationPicker {stations} value={stationId} onselect={selectStation} />

  {#if status === 'loading'}
    <p>Loading tide times…</p>
  {:else if status === 'error'}
    <p role="alert">
      Could not load tide times.
      <button type="button" onclick={() => load(stationId)}>Try again</button>
    </p>
  {:else}
    {#if nextHigh}
      <p>Next high water: <strong>{formatTime(nextHigh.time)}</strong>, {formatHeight(nextHigh.height)}</p>
    {/if}
    <TideTable {tides} />
  {/if}

  <p>
    <button type="button" onclick={() => aboutDialog.showModal()}>About these predictions</button>
  </p>

  <dialog bind:this={aboutDialog}>
    <p>
      Predictions are harmonic estimates for the next two days. Weather can move the real tide
      by half an hour and 0.3 m. Check the harbour office board before crossing a bar.
    </p>
    <form method="dialog">
      <button>Close</button>
    </form>
  </dialog>
</main>
