<script lang="ts">
  import "../app.css";

  let { data, children } = $props();
</script>

<nav class="nav">
  <a class="brand" href="/">PageTailor</a>

  <div>
    <a href="/dashboard">Dashboard</a>
    <a href="/generate">Generate</a>
    <a href="/scrape">Scrape</a>
    <a href="/pricing">Pricing</a>
  </div>
</nav>

{@render children()}
