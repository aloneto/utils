interface ProdutoPageProps {
  params: {
    id: string;
  };
}

export default function Produto({ params }: ProdutoPageProps) {
  const { id } = params;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-gray via-white to-brand-gray" />
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Detalhes técnicos</h2>
            <ul className="mt-4 space-y-2 text-sm text-black/70">
              <li>• Garantia nacional de 12 meses</li>
              <li>• Suporte ESI Exata especializado</li>
              <li>• Compatível com integração Bling</li>
            </ul>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-semibold text-brand-black">Produto {id}</h1>
            <p className="mt-3 text-sm uppercase tracking-widest text-brand-gold/80">
              Linha premium ESI
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <div className="text-3xl font-semibold text-brand-black">R$ 1.299,90</div>
            <p className="mt-2 text-sm text-black/60">Envio imediato para todo o Brasil.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="flex-1 rounded-lg bg-brand-gold px-4 py-3 text-sm font-semibold text-brand-black transition hover:-translate-y-0.5 hover:shadow-lg">
                Adicionar ao carrinho
              </button>
              <a
                href="/checkout"
                className="flex-1 rounded-lg border border-brand-black px-4 py-3 text-center text-sm font-semibold text-brand-black transition hover:-translate-y-0.5 hover:border-brand-gold hover:text-brand-gold"
              >
                Comprar agora
              </a>
            </div>
            <p className="mt-4 text-xs text-black/50">Pagamento seguro com Pix e cartão.</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Descrição</h2>
            <p className="mt-3 text-sm text-black/70">
              Descrição breve do produto, com destaque para qualidade, garantia e
              procedência. Ideal para operações corporativas e varejo premium.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
