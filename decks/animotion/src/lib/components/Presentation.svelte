<script lang="ts">
  import { onMount } from 'svelte'
  import Reveal from 'reveal.js'

  let { children }: { children?: any } = $props()
  let deckEl: HTMLDivElement | undefined

  onMount(() => {
    const deck = new Reveal(deckEl!, {
      width: 1280,
      height: 720,
      margin: 0.02,
      hash: true,
      controls: true,
      progress: true,
      center: false,
      slideNumber: 'c/t',
      transition: 'fade',
      transitionSpeed: 'fast',
      backgroundTransition: 'fade',
    })
    deck.initialize()
    return () => {
      try { deck.destroy() } catch {}
    }
  })
</script>

<div class="stage-bg"></div>
<div class="stage-grid"></div>
<div class="reveal relative z-10 h-full w-full" bind:this={deckEl}>
  <div class="slides">
    {@render children?.()}
  </div>
</div>
