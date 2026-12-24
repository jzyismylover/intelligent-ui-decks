<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    animate = false,
    animateId,
    class: className = '',
    children,
  }: {
    animate?: boolean
    animateId?: string
    class?: string
    children?: Snippet
  } = $props()
</script>

<section
  data-auto-animate={animate ? '' : undefined}
  data-auto-animate-id={animateId}
  class={className}
>
  {@render children?.()}
</section>
