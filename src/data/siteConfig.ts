/**
 * Единый источник текстов, ссылок, цен и SEO.
 * Покупатель шаблона меняет продукт здесь — компоненты сами подтянут данные.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type FeatureItem = {
  icon: "orbit" | "signal" | "layers" | "shield" | "spark" | "flow";
  title: string;
  description: string;
};

export type StepItem = {
  step: string;
  title: string;
  description: string;
};

export type PlanItem = {
  id: string;
  name: string;
  blurb: string;
  monthly: number;
  yearly: number;
  cta: string;
  highlighted?: boolean;
  features: string[];
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const siteConfig = {
  brand: {
    name: "Aether Pulse",
    short: "Pulse",
    /** Короткий слоган в шапке и футере */
    mark: "AP",
  },

  seo: {
    title: "Aether Pulse — AI-аналитика и оркестрация задач в одном пульсе",
    description:
      "Aether Pulse соединяет продуктовую аналитику, сигналы команды и ИИ-оркестрацию задач. Видите, что происходит, и сразу назначаете работу — без переключения между пятью инструментами.",
    url: "https://dreadwyn.github.io/aether-pulse",
    ogImage: "/og.png",
    locale: "ru_RU",
    keywords: [
      "AI analytics",
      "task orchestration",
      "product intelligence",
      "SaaS",
      "Aether Pulse",
    ],
  },

  links: {
    product: "#features",
    how: "#how",
    pricing: "#pricing",
    stories: "#stories",
    faq: "#faq",
    login: "#cta",
    signup: "#cta",
    demo: "#cta",
    twitter: "https://x.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    privacy: "#faq",
    terms: "#faq",
    status: "#faq",
  },

  nav: [
    { label: "Возможности", href: "#features" },
    { label: "Как работает", href: "#how" },
    { label: "Тарифы", href: "#pricing" },
    { label: "Отзывы", href: "#stories" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavItem[],

  hero: {
    eyebrow: "Новый слой операционной системы продукта",
    title: "Пульс продукта.\nЗадачи появляются сами.",
    subtitle:
      "Aether Pulse слушает метрики, тикеты и чаты — и собирает из них живую карту приоритетов. ИИ не пишет отчёты в стол: он ставит работу тем, кто должен её закрыть.",
    primaryCta: "Запустить пульс",
    secondaryCta: "Смотреть 90 секунд",
    trustLine: "Команды, которые устали клеить Amplitude, Linear и Slack вручную",
    stats: [
      { value: "41%", label: "быстрее закрывают цикл от сигнала до задачи" },
      { value: "12k", label: "событий в минуту без потери контекста" },
      { value: "3.2×", label: "плотнее использование аналитики продактами" },
    ],
  },

  logos: [
    "Northwind Labs",
    "Kite & Co",
    "Helios Bank",
    "Paperfold",
    "Vanta Grove",
    "Orbital HR",
  ],

  features: {
    eyebrow: "Возможности",
    title: "Не дашборд. Нервная система продукта.",
    subtitle:
      "Большинство SaaS показывают графики. Pulse превращает графики в очередь осмысленных действий — с владельцем, сроком и гипотезой.",
    items: [
      {
        icon: "signal",
        title: "Сигнальный слой",
        description:
          "Метрики, воронки и аномалии сжимаются в «удары пульса»: короткое событие с причиной, а не полотно из 40 графиков.",
      },
      {
        icon: "orbit",
        title: "Орбита задач",
        description:
          "Каждый сигнал может породить задачу, эпик или эксперимент. ИИ предлагает владельца по зоне ответственности.",
      },
      {
        icon: "spark",
        title: "Гипотезы на автопилоте",
        description:
          "Pulse пишет черновик гипотезы: что сломалось, кого задело, какой рычаг проверить. Вы правите, а не начинаете с нуля.",
      },
      {
        icon: "layers",
        title: "Контекст без вкладок",
        description:
          "Снимок воронки, тред в Slack и задача живут в одной карточке. Переключаться между Amplitude и Linear больше не нужно.",
      },
      {
        icon: "flow",
        title: "Ритм команды",
        description:
          "Еженедельный Pulse Brief: что ускорилось, что застыло, какие обещания сорвутся, если ничего не трогать.",
      },
      {
        icon: "shield",
        title: "Контроль и границы",
        description:
          "SSO, роли, аудит действий ИИ. Модель видит только те источники, которые вы явно подключили.",
      },
    ] satisfies FeatureItem[],
  },

  how: {
    eyebrow: "Как это устроено",
    title: "Три такта. Потом продукт дышит сам.",
    subtitle:
      "Внедрение занимает дни, не квартал. Pulse не заменяет ваш стек — он становится тонкой плёнкой поверх него.",
    steps: [
      {
        step: "01",
        title: "Подключите источники",
        description:
          "Аналитика, трекер задач, репозиторий и чат. Pulse читает события, не копирует ваши базы целиком.",
      },
      {
        step: "02",
        title: "Задайте зоны пульса",
        description:
          "Рост, активация, биллинг, надёжность. Каждая зона знает владельца, SLA и «норму» здорового ритма.",
      },
      {
        step: "03",
        title: "Работайте по ударам",
        description:
          "Вместо утреннего дашборда — лента пульса. Подтвердили гипотезу — задача уже в очереди нужного человека.",
      },
    ] satisfies StepItem[],
  },

  pricing: {
    eyebrow: "Тарифы",
    title: "Платите за ритм, не за сиденья впустую.",
    subtitle:
      "Годовой план экономит два месяца. Все тарифы включают сигнальный слой; выше — глубже оркестрация и права.",
    monthlyLabel: "Месяц",
    yearlyLabel: "Год",
    yearlyHint: "−17%",
    yearlyNote: "При оплате за год — 10 месяцев по цене 12.",
    plans: [
      {
        id: "signal",
        name: "Signal",
        blurb: "Для небольшой продуктовой ячейки, которой нужен живой пульс метрик.",
        monthly: 49,
        yearly: 41,
        cta: "Начать с Signal",
        features: [
          "До 5 рабочих зон",
          "2 источника данных",
          "Pulse Brief раз в неделю",
          "Базовые гипотезы ИИ",
          "Email-поддержка",
        ],
      },
      {
        id: "orbit",
        name: "Orbit",
        blurb: "Для команд, где аналитика должна сразу становиться работой.",
        monthly: 129,
        yearly: 107,
        cta: "Выбрать Orbit",
        highlighted: true,
        features: [
          "Безлимит зон и источников",
          "Оркестрация задач в Linear / Jira",
          "Авто-владельцы по карте ответственности",
          "Аудит действий ИИ",
          "SSO и приоритетный чат",
          "Кастомные ритмы (daily / weekly)",
        ],
      },
      {
        id: "aether",
        name: "Aether",
        blurb: "Для организаций с несколькими продуктами и жёстким контуром доступа.",
        monthly: 349,
        yearly: 290,
        cta: "Поговорить с нами",
        features: [
          "Мультипродуктовые пространства",
          "Приватный инференс по запросу",
          "Слои данных и DPA",
          "Выделенный успех внедрения",
          "SLA 99.9%",
          "Онбординг под ваш стек",
        ],
      },
    ] satisfies PlanItem[],
  },

  testimonials: {
    eyebrow: "Голоса",
    title: "Меньше ритуалов. Больше ударов в цель.",
    subtitle:
      "Команды, которые выкинули еженедельный «статус ради статуса» и оставили только то, что двигает метрику.",
    items: [
      {
        quote:
          "Раньше аналитик писал постмортем, продакт читал его через два дня, и задача рождалась на третий. Pulse сжимает это в один удар — пока воронка ещё тёплая.",
        name: "Марина Волк",
        role: "Head of Product",
        company: "Paperfold",
        initials: "МВ",
      },
      {
        quote:
          "Нам не нужен был ещё один дашборд. Нужен был кто-то, кто не даст росту умереть в Slack. Orbit-тариф окупился на первом месяце удержания.",
        name: "Jonas Hale",
        role: "Founder",
        company: "Kite & Co",
        initials: "JH",
      },
      {
        quote:
          "ИИ здесь не болтает. Он предлагает владельца и черновик гипотезы. Мы отклоняем треть — и это нормально. Остальное идёт в спринт без совещания.",
        name: "Илья Реут",
        role: "VP Engineering",
        company: "Helios Bank",
        initials: "ИР",
      },
    ] satisfies TestimonialItem[],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Коротко о том, что обычно спрашивают до оплаты.",
    items: [
      {
        question: "Это замена Amplitude / Mixpanel?",
        answer:
          "Нет. Pulse читает ваши события и делает из них операционный слой. Источник правды по сырым данным остаётся у вас. Мы не просим переезжать на новую аналитику.",
      },
      {
        question: "Куда уходят задачи?",
        answer:
          "В Linear, Jira или во внутреннюю очередь Pulse. Можно настроить правило: сигнал уровня «критичный» сразу создаёт тикет с метками зоны.",
      },
      {
        question: "Насколько автономен ИИ?",
        answer:
          "По умолчанию Pulse предлагает, человек подтверждает. На тарифе Orbit можно включить автосоздание задач в песочнице или по узким правилам (например, только падение активации > 8%).",
      },
      {
        question: "Где обрабатываются данные?",
        answer:
          "Регион EU по умолчанию. Для Aether доступен выделенный контур. Мы не обучаем публичные модели на ваших событиях.",
      },
      {
        question: "Можно ли попробовать без карты?",
        answer:
          "Да. 14 дней Orbit без привязки карты. Источники отключаются в один клик, данные сигналов можно экспортировать.",
      },
      {
        question: "Как быстро внедрение?",
        answer:
          "Первый полезный пульс — обычно на второй день после подключения аналитики и трекера. Карту зон можно начать с трёх: активация, оплата, надёжность.",
      },
    ] satisfies FaqItem[],
  },

  cta: {
    title: "Дайте продукту пульс, а не ещё один отчёт.",
    subtitle:
      "Поднимите Orbit за 14 дней. Если команда не начнёт закрывать цикл «сигнал → задача» быстрее — просто уйдёте, без театра отмены.",
    placeholder: "рабочая почта",
    button: "Получить доступ",
    note: "Без спама. Письмо с кабинетом и коротким брифом по подключению.",
  },

  footer: {
    tagline: "Операционная система ритма продукта.",
    columns: [
      {
        title: "Продукт",
        links: [
          { label: "Возможности", href: "#features" },
          { label: "Как работает", href: "#how" },
          { label: "Тарифы", href: "#pricing" },
          { label: "Статус", href: "#faq" },
        ],
      },
      {
        title: "Компания",
        links: [
          { label: "Отзывы", href: "#stories" },
          { label: "FAQ", href: "#faq" },
          { label: "Конфиденциальность", href: "#faq" },
          { label: "Условия", href: "#faq" },
        ],
      },
    ],
    copyright: "Aether Pulse · шаблон NB.Dev. Готов к кастомизации под ваш продукт.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
