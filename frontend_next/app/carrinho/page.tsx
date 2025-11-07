export default function Carrinho() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-semibold text-brand-black">Carrinho</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-dashed border-black/20 bg-white p-8 text-center text-black/50">
            Seu carrinho está vazio.
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-black">Resumo</h2>
            <dl className="mt-4 space-y-3 text-sm text-black/70">
              <div className="flex items-center justify-between">
                <dt>Subtotal</dt>
                <dd>R$ 0,00</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>Frete</dt>
                <dd>Calculado no checkout</dd>
              </div>
            </dl>
            <hr className="my-4 border-black/10" />
            <div className="flex items-center justify-between text-base font-semibold text-brand-black">
              <span>Total estimado</span>
              <span>R$ 0,00</span>
            </div>
            <a
              href="/checkout"
              className="mt-6 flex items-center justify-center rounded-lg bg-brand-gold px-4 py-3 text-sm font-semibold text-brand-black transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Ir para o checkout
            </a>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-black/60">
            Precisa de ajuda? Envie um e-mail para atendimento@esiexata.com.br
          </div>
        </aside>
      </div>
    </section>
  );
}
