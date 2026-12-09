// src/data/apps.ts
// Apps próprios, publicados pela Campier (https://campier.app).
// Um app novo = um item aqui. Ordem: o mais recente primeiro.
// Projetos feitos nas empresas ficam em projects.ts.

export type StatusApp = 'em-breve' | 'teste-fechado' | 'na-loja';

export interface App {
  slug: string;
  nome: string;
  /** Ícone em public/apps/. Sem ícone, o card mostra a inicial. */
  icone?: string;
  descPt: string;
  descEn: string;
  /** O que vale contar para quem avalia o código (2 a 4 itens). */
  destaquesPt: string[];
  destaquesEn: string[];
  tags: string[];
  status: StatusApp;
  /** Página do app no site da Campier. */
  site?: string;
  /** Link da Play Store, quando estiver publicado. */
  play?: string;
}

export const campier = {
  site: 'https://campier.app/',
};

export const apps: App[] = [
  {
    slug: 'cronobolha',
    nome: 'Cronobolha',
    icone: '/apps/cronobolha.webp?v=74de66d',
    descPt: 'Cronômetro, temporizador e sequências numa bolha que fica por cima dos outros apps: o tempo segue à vista enquanto se usa o celular.',
    descEn: 'Stopwatch, timer and interval sequences in a bubble that floats over other apps, so the time stays in sight while you use your phone.',
    destaquesPt: [
      'Bolha e serviço em primeiro plano em Kotlin, com as telas em Flutter',
      'Desenho próprio em Canvas: formas, anel, enchimento e efeitos',
      'Alarme exato para avisar no fim de cada etapa, com o app fechado',
      'Licença da compra assinada, conferida num servidor sem banco de dados',
    ],
    destaquesEn: [
      'Bubble and foreground service in Kotlin, with the screens in Flutter',
      'Custom Canvas drawing: shapes, ring, fill and effects',
      'Exact alarm to alert at the end of each step, even with the app closed',
      'Signed purchase license, checked by a server with no database',
    ],
    tags: ['Flutter', 'Dart', 'Kotlin', 'Cloudflare Workers'],
    status: 'teste-fechado',
    site: 'https://campier.app/cronobolha/',
  },
  {
    slug: 'financeiro',
    nome: 'Controle Financeiro',
    icone: '/apps/financeiro.webp',
    descPt: 'Controle de gastos e receitas do mês: você escreve ou fala “gastei 50 no mercado ontem” e o app preenche valor, categoria e data.',
    descEn: 'Tracks monthly spending and income: you type or say “spent 50 at the grocery store yesterday” and the app fills in the amount, category and date.',
    destaquesPt: [
      'Leitor de frases em Dart puro, com mais de 800 testes',
      'Offline: SQLite com Drift e dinheiro em centavos inteiros',
      'Backup em arquivo ou no Drive da própria pessoa, com login opcional',
      'Cartões, limites por categoria com avisos e bloqueio por biometria',
    ],
    destaquesEn: [
      'Sentence reader in pure Dart, with over 800 tests',
      'Offline: SQLite with Drift and money kept as whole cents',
      'Backup to a file or to the user’s own Drive, with optional sign-in',
      'Credit cards, per-category limits with alerts and biometric lock',
    ],
    tags: ['Flutter', 'Dart', 'SQLite', 'Drift', 'Riverpod'],
    status: 'teste-fechado',
    site: 'https://campier.app/financeiro/',
  },
  {
    slug: 'parcelas',
    nome: 'Até Quitar',
    icone: '/apps/ate-quitar.webp?v=11ba37a',
    descPt: 'Acompanhe financiamentos e consórcios de carro, moto ou imóvel. Veja quanto já pagou, quanto falta e quando está prevista a quitação.',
    descEn: 'Track car, motorcycle and home financing and Brazilian consórcios. See how much you’ve paid, what remains, and your estimated payoff date.',
    destaquesPt: [
      'Motor de cálculo Price e SAC em Dart puro, com testes',
      'Dados no aparelho e backup em arquivo ou no Google Drive da própria pessoa',
      'Avisos de vencimento, comprovantes e divisão de pagamentos',
    ],
    destaquesEn: [
      'Price and SAC amortization engine in pure Dart, with tests',
      'On-device data with file backup or backup to the user’s own Google Drive',
      'Due-date reminders, payment attachments and split payments',
    ],
    tags: ['Flutter', 'Dart', 'SQLite', 'Riverpod', 'Kotlin'],
    status: 'em-breve',
    site: 'https://campier.app/ate-quitar/',
  },
];
