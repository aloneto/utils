export default function Home() {
  return (
    <section>
      <div className="relative overflow-hidden bg-brand-black text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">
              Curadoria premium
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Eletrônicos importados selecionados pela ESI Exata
            </h1>
            <p className="text-lg text-white/80">
              Estoque enxuto e entrega rápida para operações B2C e B2B com suporte
              especializado, Pix e Cartão integrados.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="/produtos"
                className="inline-flex items-center justify-center rounded-md bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-black transition-transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                Ver coleção
              </a>
              <a
                href="/contato"
                className="inline-flex items-center justify-center rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Falar com especialista
              </a>
            </div>
          </div>
        </div>
        <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-brand-gold/30 to-transparent md:block" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-2xl font-semibold md:text-3xl">Destaques</h2>
          <p className="max-w-xl text-sm text-black/70">
            Produtos em pronta entrega com importação homologada, garantia nacional e
            suporte pós-venda dedicado para parceiros corporativos e consumidores finais.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <a
              key={i}
              href={`/produto/${i + 1}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[4/3] w-full bg-gradient-to-br from-brand-gray via-white to-brand-gray" />
              <div className="space-y-2 p-4">
                <div className="text-sm uppercase tracking-wide text-brand-gold/80">
                  Linha ESI Prime
                </div>
                <div className="text-lg font-semibold text-brand-black">
                  Produto {i + 1}
                </div>
                <p className="text-sm text-black/60">
                  R$ {(1999.9 + i * 100).toFixed(2)} • envio imediato
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-black transition-colors group-hover:text-brand-gold">
                  Ver detalhes
                  <span aria-hidden className="translate-y-[1px]">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="bg-brand-gray/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-brand-black">Integração Bling</h3>
            <p className="mt-3 text-sm text-black/70">
              Sincronização de catálogo e pedidos automatizada com Bling ERP para manter
              preços, estoque e faturamento sempre alinhados.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-brand-black">Pagamentos Pix & Cartão</h3>
            <p className="mt-3 text-sm text-black/70">
              Fluxo de checkout seguro com gateway homologado, QR Code Pix dinâmico e
              captura imediata via cartão.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-brand-black">Suporte B2B</h3>
            <p className="mt-3 text-sm text-black/70">
              Perfis empresariais com listas de preço personalizadas e atendimento dedicado
              para negociações recorrentes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
