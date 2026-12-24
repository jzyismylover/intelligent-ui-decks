<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    order,
    class: className = '',
    children,
  }: {
    order?: number
    class?: string
    children?: Snippet
  } = $props()
</script>

<div class={`fragment fade-up ${className}`} data-fragment-index={order}>
  {@render children?.()}
</div>
