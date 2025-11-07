export default function Produtos() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold md:text-4xl">Produtos</h1>
          <p className="mt-2 text-sm text-black/60">
            Catálogo modular pronto para integrar com ERP Bling e listas de preço B2B.
          </p>
        </div>
        <form className="flex w-full max-w-md items-center gap-3">
          <input
            type="search"
            placeholder="Buscar por nome ou SKU"
            className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm shadow-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
          />
          <button
            type="submit"
            className="rounded-lg bg-brand-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-gold hover:text-brand-black"
          >
            Buscar
          </button>
        </form>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <a
            key={i}
            href={`/produto/${i + 1}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-brand-gray via-white to-brand-gray" />
            <div className="space-y-2 p-4">
              <div className="text-lg font-semibold text-brand-black">Produto {i + 1}</div>
              <p className="text-sm text-black/60">R$ {(999.9 + i * 80).toFixed(2)}</p>
              <span className="inline-flex items-center text-sm font-medium text-brand-black transition group-hover:text-brand-gold">
                Ver detalhes →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
