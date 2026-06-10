<script lang="ts">let { data, form } = $props();</script>
<div class="container">
  <h1>Dashboard</h1>
  <div class="grid dash">
    <form method="POST" action="?/generate" class="card grid">
      <h2>Create page copy</h2>
      {#if form?.message}<p class="success">{form.message}</p>{/if}
      <label>Brand name<input name="brand" placeholder="Acme Studio" required /></label>
      <label>Website URL to scrape (optional)<input name="websiteUrl" placeholder="https://example.com" /></label>
      <label>Page type<select name="pageType"><option value="landing">Landing</option><option value="about">About</option><option value="service">Service</option><option value="product">Product</option><option value="faq">FAQ</option></select></label>
      <label>Tone<input name="tone" placeholder="professional, friendly, bold" /></label>
      <label>Audience<input name="audience" placeholder="startup founders, local businesses" /></label>
      <label>Keywords<textarea name="keywords" rows="3" placeholder="SEO keywords"></textarea></label>
      <button>Generate</button>
    </form>
    <section class="grid">
      <h2>Saved projects</h2>
      {#each data.projects as p}
        <article class="card">
          <p class="muted">{p.page_type} · {new Date(p.created_at).toLocaleDateString()}</p>
          <h3>{p.brand}</h3>
          {#each p.generated_content as section}
            <h4>{section.title}</h4><p>{section.body}</p>
          {/each}
        </article>
      {:else}<p class="muted">No projects yet.</p>{/each}
    </section>
  </div>
</div>
<style>.dash{grid-template-columns:420px 1fr;align-items:start}@media(max-width:900px){.dash{grid-template-columns:1fr}}</style>
