<script lang="ts">
  let {
    order,
    class: className = '',
    children,
  }: {
    order?: number
    class?: string
    children?: any
  } = $props()
</script>

<div class={`fragment fade-up ${className}`} data-fragment-index={order}>
  {@render children?.()}
</div>
