export default function Checkout() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-semibold text-brand-black">Checkout</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-black">Endereço de entrega</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-medium uppercase tracking-wide text-black/50">
                CEP
                <input
                  className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                  placeholder="00000-000"
                  inputMode="numeric"
                />
              </label>
              <label className="text-xs font-medium uppercase tracking-wide text-black/50">
                Estado
                <input
                  className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                  placeholder="SP"
                />
              </label>
              <label className="text-xs font-medium uppercase tracking-wide text-black/50 sm:col-span-2">
                Endereço
                <input
                  className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                  placeholder="Rua, número, complemento"
                />
              </label>
              <label className="text-xs font-medium uppercase tracking-wide text-black/50">
                Cidade
                <input
                  className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                  placeholder="São Paulo"
                />
              </label>
              <label className="text-xs font-medium uppercase tracking-wide text-black/50">
                Bairro
                <input
                  className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                  placeholder="Centro"
                />
              </label>
            </div>
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-black">Pagamento</h2>
            <label className="mt-4 block text-xs font-medium uppercase tracking-wide text-black/50">
              Método de pagamento
              <select className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50">
                <option>Pix</option>
                <option>Cartão</option>
              </select>
            </label>
            <button className="mt-6 w-full rounded-lg bg-brand-gold px-4 py-3 text-sm font-semibold text-brand-black transition hover:-translate-y-0.5 hover:shadow-lg">
              Finalizar pedido
            </button>
            <p className="mt-3 text-xs text-black/50">
              Seus dados são protegidos com criptografia TLS 1.2.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-brand-black">Resumo do pedido</h2>
            <dl className="mt-4 space-y-3 text-sm text-black/70">
              <div className="flex items-center justify-between">
                <dt>Subtotal</dt>
                <dd>R$ 0,00</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>Frete</dt>
                <dd>A calcular</dd>
              </div>
            </dl>
            <hr className="my-4 border-black/10" />
            <div className="flex items-center justify-between text-base font-semibold text-brand-black">
              <span>Total</span>
              <span>R$ 0,00</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
