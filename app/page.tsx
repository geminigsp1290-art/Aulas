const tracks = [
  {
    title: "Fundamentos do PHP",
    description:
      "Sintaxe, variáveis, arrays, funções e boas práticas para começar do zero com segurança.",
    lessons: "12 lições",
  },
  {
    title: "PHP Orientado a Objetos",
    description:
      "Classes, herança, interfaces, traits e padrões para construir aplicações robustas.",
    lessons: "10 lições",
  },
  {
    title: "APIs com PHP",
    description:
      "Crie endpoints REST, valide dados, use autenticação e organize seu código.",
    lessons: "9 lições",
  },
];

const features = [
  {
    title: "Editor interativo",
    description:
      "Resolva desafios diretamente no navegador com feedback em tempo real.",
  },
  {
    title: "Trilhas guiadas",
    description:
      "Progrida com um roteiro claro do básico ao avançado apenas em PHP.",
  },
  {
    title: "Projetos práticos",
    description:
      "Construa scripts, APIs e mini-sistemas para o seu portfólio.",
  },
  {
    title: "Comunidade PHP",
    description:
      "Compartilhe dúvidas e conquistas com outros estudantes focados em PHP.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-lg font-bold text-slate-950">
            PHP
          </span>
          <div>
            <p className="text-lg font-semibold">Coddy PHP</p>
            <p className="text-sm text-slate-300">Aprenda PHP do zero</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
          <a className="transition hover:text-amber-300" href="#trilhas">
            Trilhas
          </a>
          <a className="transition hover:text-amber-300" href="#desafios">
            Desafios
          </a>
          <a className="transition hover:text-amber-300" href="#comunidade">
            Comunidade
          </a>
        </nav>
        <button className="rounded-full border border-slate-700 px-5 py-2 text-sm font-semibold text-slate-100 transition hover:border-amber-300 hover:text-amber-300">
          Entrar
        </button>
      </header>

      <main>
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-6 pb-24 pt-16 text-center md:flex-row md:text-left">
          <div className="flex-1 space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-amber-300">
              Plataforma focada 100% em PHP
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Aprenda PHP resolvendo desafios reais, do básico ao profissional.
            </h1>
            <p className="text-lg text-slate-200">
              Uma experiência inspirada no Coddy para você dominar PHP com lições
              curtas, desafios práticos e projetos que simulam o dia a dia de
              desenvolvimento.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">
                Começar gratuitamente
              </button>
              <button className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-amber-300 hover:text-amber-300">
                Ver trilhas
              </button>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-slate-300">
              <span>+150 desafios práticos</span>
              <span>Certificados por trilha</span>
              <span>Projetos guiados</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>editor.php</span>
                <span>PHP 8.3</span>
              </div>
              <pre className="mt-4 overflow-hidden rounded-2xl bg-slate-950 p-6 text-left text-sm text-slate-100">
                <code>
                  {`<?php\n$desafio = "Gerar uma API";\n\nfunction iniciarTrilha($tema) {\n    return "Iniciando trilha de {$tema}!";\n}\n\necho iniciarTrilha("PHP");\n`}
                </code>
              </pre>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Saída esperada</span>
                <span className="text-amber-300">Iniciando trilha de PHP!</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="desafios"
          className="mx-auto w-full max-w-6xl px-6 pb-20"
        >
          <div className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/50 p-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold">Desafios diários em PHP</h2>
              <p className="mt-3 text-slate-200">
                Resolva exercícios com validação automática, dicas inteligentes e
                explicações rápidas para acelerar seu aprendizado.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  <p className="text-sm font-semibold text-amber-300">
                    {feature.title}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trilhas" className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold">Trilhas 100% PHP</h2>
              <p className="mt-3 max-w-xl text-slate-200">
                Conteúdos organizados em trilhas curtas para você avançar
                rapidamente e com consistência.
              </p>
            </div>
            <button className="w-fit rounded-full border border-slate-700 px-6 py-2 text-sm font-semibold text-slate-100 transition hover:border-amber-300 hover:text-amber-300">
              Ver todas as trilhas
            </button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {tracks.map((track) => (
              <article
                key={track.title}
                className="flex h-full flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <div>
                  <h3 className="text-xl font-semibold">{track.title}</h3>
                  <p className="mt-3 text-sm text-slate-300">
                    {track.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between text-sm text-slate-300">
                  <span>{track.lessons}</span>
                  <span className="text-amber-300">Ver detalhes</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-amber-400/20 via-slate-900/60 to-slate-950 p-8">
              <h2 className="text-3xl font-semibold">
                Projetos guiados para o mercado
              </h2>
              <p className="mt-4 text-slate-200">
                Construa um mini CRM em PHP, um painel administrativo e uma API
                completa para consolidar seu conhecimento com projetos reais.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li>✔ Estrutura MVC simplificada</li>
                <li>✔ Integração com banco de dados</li>
                <li>✔ Boas práticas de segurança</li>
              </ul>
            </div>
            <div
              id="comunidade"
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8"
            >
              <h3 className="text-2xl font-semibold">Comunidade focada em PHP</h3>
              <p className="mt-4 text-slate-200">
                Receba feedback, participe de desafios em grupo e acompanhe seu
                progresso com outros estudantes.
              </p>
              <div className="mt-6 flex flex-col gap-4 text-sm text-slate-300">
                <div className="flex items-center justify-between">
                  <span>Atividade semanal</span>
                  <span className="text-amber-300">+32%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Desafios resolvidos</span>
                  <span className="text-amber-300">2.400+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Projetos concluídos</span>
                  <span className="text-amber-300">980+</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row">
          <p>© 2024 Coddy PHP. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <span>Suporte</span>
            <span>Termos</span>
            <span>Privacidade</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
