<script lang="ts">
  import { onMount, type Snippet } from 'svelte'
  import Reveal from 'reveal.js'

  let { children }: { children?: Snippet } = $props()
  let deckEl: HTMLDivElement | undefined

  onMount(() => {
    if (!deckEl) return
    const deck = new Reveal(deckEl, {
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
    void deck.initialize().catch(() => undefined)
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
