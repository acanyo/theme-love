<svelte:options
        customElement={{
    tag: 'my-counter',

  }}
/>


<script lang="ts">
    let count = $state(0);
</script>

<div class="bg-green-500 w-32 p-5 rounded-2xl">

    <button type="button" onclick={() => count++} class="bg-blue-500 p-4 rounded-lg text-white">
        count1: {count}
    </button>


</div>
