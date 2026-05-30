import { Link } from "react-router-dom";
import BackgroundEffects from "../components/BackgroundEffects";

export default function Login() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Próximo passo: conectar esse formulário ao Supabase.");
  }

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <BackgroundEffects />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <div className="text-sm font-semibold tracking-[0.2em] text-slate-300">
          SIMULADOR-AMORTIZACAO
        </div>
        <Link
          to="/"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
        >
          Voltar
        </Link>
      </header>

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl items-center px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid w-full gap-8 lg:grid-cols-[1fr_440px]">
          <section className="flex flex-col justify-center">
            <div className="inline-flex w-fit rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-100">
              Área de acesso
            </div>

            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Entre na sua conta e acompanhe suas{" "}
              <span className="bg-gradient-to-r from-blue-300 to-emerald-300 bg-clip-text text-transparent">
                simulações de amortização
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              Nesta primeira etapa, vamos criar a tela visual de login. Depois conectamos com
              banco de dados e autenticação real.
            </p>
          </section>

          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold tracking-tight">Login</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Entre com seu e-mail e senha para acessar sua área.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-slate-200">E-mail</span>
                <input
                  type="email"
                  placeholder="voce@email.com"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-base text-white outline-none transition focus:border-blue-400/60"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-slate-200">Senha</span>
                <input
                  type="password"
                  placeholder="********"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-base text-white outline-none transition focus:border-blue-400/60"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-emerald-500 px-4 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95"
              >
                Entrar
              </button>

              <button
                type="button"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Entrar com Google
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between gap-4 text-sm text-slate-400">
              <button type="button" className="transition hover:text-white">
                Esqueci minha senha
              </button>
              <button type="button" className="transition hover:text-white">
                Criar conta
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}