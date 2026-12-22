<script lang="ts">
  let {
    animate = false,
    animateId,
    class: className = '',
    children,
  }: {
    animate?: boolean
    animateId?: string
    class?: string
    children?: any
  } = $props()
</script>

<section
  data-auto-animate={animate ? '' : undefined}
  data-auto-animate-id={animateId}
  class={className}
>
  {@render children?.()}
</section>
