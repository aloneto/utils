export default function Conta() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <div className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-brand-black">Minha conta</h1>
        <p className="mt-3 text-sm text-black/60">
          Faça login para acompanhar seus pedidos, notas fiscais e condições especiais
          da sua organização no ecossistema ESI Exata.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <form className="space-y-4">
            <h2 className="text-lg font-semibold text-brand-black">Entrar</h2>
            <label className="block text-xs font-medium uppercase tracking-wide text-black/50">
              E-mail
              <input
                type="email"
                autoComplete="email"
                className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                placeholder="voce@empresa.com"
              />
            </label>
            <label className="block text-xs font-medium uppercase tracking-wide text-black/50">
              Senha
              <input
                type="password"
                autoComplete="current-password"
                className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                placeholder="••••••••"
              />
            </label>
            <button className="w-full rounded-lg bg-brand-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-gold hover:text-brand-black">
              Acessar conta
            </button>
          </form>
          <div className="rounded-xl border border-dashed border-brand-gold/60 bg-brand-gold/10 p-6">
            <h2 className="text-lg font-semibold text-brand-black">Ainda não possui acesso?</h2>
            <p className="mt-2 text-sm text-black/60">
              Cadastre-se ou solicite convite para vincular sua organização e habilitar
              listas de preço personalizadas.
            </p>
            <a
              href="/cadastro"
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-brand-black px-4 py-2 text-sm font-semibold text-brand-black transition hover:-translate-y-0.5 hover:border-brand-gold hover:text-brand-gold"
            >
              Criar conta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
