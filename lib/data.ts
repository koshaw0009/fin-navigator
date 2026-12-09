export type CategoryAccent = "blue" | "orange";

export type CategoryIcon = "debit" | "credit" | "loans";

export type Category = {
  id: string;
  title: string;
  condition: string;
  description: string;
  accent: CategoryAccent;
  icon: CategoryIcon;
  href: string;
};

export const categories: Category[] = [
  {
    id: "debit-cards",
    title: "Дебетовые карты",
    condition: "Кэшбэк до 10%",
    description:
      "Возврат с покупок и бесплатное обслуживание у банков-партнёров.",
    accent: "blue",
    icon: "debit",
    href: "#debit-cards",
  },
  {
    id: "credit-cards",
    title: "Кредитные карты",
    condition: "Льготный период до 120 дней",
    description:
      "Без процентов в льготный период и прозрачные условия выпуска.",
    accent: "orange",
    icon: "credit",
    href: "#credit-cards",
  },
  {
    id: "loans",
    title: "Займы",
    condition: "Первый под 0%",
    description:
      "Быстрое решение и понятный график платежей без скрытых комиссий.",
    accent: "orange",
    icon: "loans",
    href: "#loans",
  },
];

export type BankProduct = {
  id: string;
  bank: string;
  bankMonogram: string;
  logoUrl?: string;
  name: string;
  conditions: string[];
  referralUrl: string;
};

export const productsByCategory: Record<string, BankProduct[]> = {
  "debit-cards": [
    {
      id: "debit-vtb-mir",
      bank: "ВТБ",
      bankMonogram: "ВТ",
      logoUrl: "/assets/vtb-logo.webp",
      name: "Дебетовая карта МИР",
      conditions: [
        "Платёжная система МИР",
        "Кэшбэк на покупки",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/debit-vtb-mir",
    },
    {
      id: "debit-alfa-orange",
      bank: "Альфа-Банк",
      bankMonogram: "АБ",
      logoUrl: "/assets/alfa-logo.webp",
      name: "Дебетовая Апельсиновая Карта",
      conditions: [
        "Кэшбэк на покупки",
        "Проценты на остаток",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/debit-alfa-orange",
    },
    {
      id: "debit-rshb-unionpay",
      bank: "Россельхозбанк (РСХБ) UnionPay",
      bankMonogram: "РС",
      logoUrl: "/assets/rshb-logo.webp",
      name: "Дебетовая карта",
      conditions: [
        "Платёжная система UnionPay",
        "Кэшбэк на покупки",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/debit-rshb-unionpay",
    },
    {
      id: "debit-tbank-black",
      bank: "Т-Банк",
      bankMonogram: "Т",
      logoUrl: "/assets/tbank-logo.webp",
      name: "Дебетовая карта Black",
      conditions: [
        "Кэшбэк на покупки",
        "Проценты на остаток",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/debit-tbank-black",
    },
    {
      id: "debit-renessans",
      bank: "Ренессанс Банк",
      bankMonogram: "РБ",
      logoUrl: "/assets/renessans-logo.webp",
      name: "Дебетовая карта",
      conditions: [
        "Бесплатное обслуживание",
        "Кэшбэк на покупки",
        "Снятие без комиссии",
      ],
      referralUrl: "https://example.com/go/debit-renessans",
    },
    {
      id: "debit-otp",
      bank: "ОТП Банк",
      bankMonogram: "ОТП",
      logoUrl: "/assets/otp-logo.webp",
      name: "Дебетовая «ОТП Карта» + Бесплатный платежный стикер",
      conditions: [
        "Кэшбэк на покупки",
        "Бесплатный платежный стикер",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/debit-otp",
    },
    {
      id: "debit-psb-cashback",
      bank: "Промсвязьбанк (ПСБ)",
      bankMonogram: "ПСБ",
      logoUrl: "/assets/psb-logo.webp",
      name: "Карта «Твой кешбэк»",
      conditions: [
        "Кэшбэк на покупки",
        "Бесплатное обслуживание",
        "Снятие без комиссии",
      ],
      referralUrl: "https://example.com/go/debit-psb-cashback",
    },
    {
      id: "debit-akbars",
      bank: "Ак Барс Банк",
      bankMonogram: "АБ",
      logoUrl: "/assets/akbars-logo.webp",
      name: "Дебетовая карта «Ничего лишнего»",
      conditions: [
        "Бесплатное обслуживание",
        "Кэшбэк на покупки",
        "Снятие без комиссии",
      ],
      referralUrl: "https://example.com/go/debit-akbars",
    },
    {
      id: "debit-fora",
      bank: "ФОРА-БАНК",
      bankMonogram: "ФБ",
      logoUrl: "/assets/fora-logo.webp",
      name: "Дебетовая карта с повышенным кешбэком МИР «Все включено»",
      conditions: [
        "Повышенный кэшбэк",
        "Платёжная система МИР",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/debit-fora",
    },
    {
      id: "debit-ubrir",
      bank: "УБРиР Банк",
      bankMonogram: "УБ",
      logoUrl: "/assets/ubrir-logo.webp",
      name: "Дебетовая карта «Моя Жизнь»",
      conditions: [
        "Кэшбэк на покупки",
        "Бесплатное обслуживание",
        "Снятие без комиссии",
      ],
      referralUrl: "https://example.com/go/debit-ubrir",
    },
  ],
  "credit-cards": [
    {
      id: "credit-renessans",
      bank: "Ренессанс Банк",
      bankMonogram: "РБ",
      logoUrl: "/assets/renessans-logo.webp",
      name: "Кредитная карта",
      conditions: [
        "Льготный период без процентов",
        "Кэшбэк на покупки",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/credit-renessans",
    },
    {
      id: "credit-otp",
      bank: "ОТП Банк",
      bankMonogram: "ОТП",
      logoUrl: "/assets/otp-credit-logo.webp",
      name: "Кредитная карта 120 дней без %",
      conditions: [
        "Льготный период до 120 дней",
        "Без процентов в льготный период",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/credit-otp",
    },
    {
      id: "credit-uralsib",
      bank: "Уралсиб Банк",
      bankMonogram: "УБ",
      logoUrl: "/assets/uralsib-logo.webp",
      name: "Кредитная карта «120 дней»",
      conditions: [
        "Льготный период до 120 дней",
        "Без процентов в льготный период",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/credit-uralsib",
    },
    {
      id: "credit-tbank",
      bank: "Т-Банк",
      bankMonogram: "Т",
      logoUrl: "/assets/tbank-drive-logo.webp",
      name: "Кредитная карта Drive",
      conditions: [
        "Льготный период без процентов",
        "Кэшбэк на покупки",
        "Бесплатное обслуживание",
      ],
      referralUrl: "https://example.com/go/credit-tbank-drive",
    },
  ],
  loans: [
    {
      id: "loan-alfa-dengi",
      bank: "Альфа-Деньги",
      bankMonogram: "АД",
      logoUrl: "/assets/alfa-dengi-logo.webp",
      name: "Кредитный лимит",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-alfa-dengi",
    },
    {
      id: "loan-belka-credit",
      bank: "Belka Credit",
      bankMonogram: "BC",
      logoUrl: "/assets/belka-credit-logo.webp",
      name: "Микрозайм",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-belka-credit",
    },
    {
      id: "loan-oneclickmoney",
      bank: "OneClickMoney",
      bankMonogram: "OC",
      logoUrl: "/assets/oneclickmoney-logo.webp",
      name: "Микрозайм",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-oneclickmoney",
    },
    {
      id: "loan-migcredit",
      bank: "МигКредит",
      bankMonogram: "МК",
      logoUrl: "/assets/migcredit-logo.webp",
      name: "Микрозайм",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-migcredit",
    },
    {
      id: "loan-moneyman",
      bank: "MoneyMan",
      bankMonogram: "MM",
      logoUrl: "/assets/moneyman-logo.webp",
      name: "Микрозайм",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-moneyman",
    },
    {
      id: "loan-webzaim",
      bank: "Веб-займ",
      bankMonogram: "ВЗ",
      logoUrl: "/assets/webzaim-logo.webp",
      name: "Микрозайм",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-webzaim",
    },
    {
      id: "loan-dobrozaim",
      bank: "ДоброЗайм",
      bankMonogram: "ДЗ",
      logoUrl: "/assets/dobrozaim-logo.webp",
      name: "Микрозайм",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-dobrozaim",
    },
    {
      id: "loan-vivamoney",
      bank: "Viva деньги",
      bankMonogram: "VD",
      logoUrl: "/assets/viva-dengi-logo.webp",
      name: "Микрозайм",
      conditions: [
        "Онлайн-оформление",
        "Деньги на карту",
        "Решение за несколько минут",
      ],
      referralUrl: "https://example.com/go/loan-vivamoney",
    },
  ],
};

export type Step = {
  id: string;
  number: number;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    id: "choose",
    number: 1,
    title: "Выбираете продукт",
    description:
      "Сравниваете категории и условия банков-партнёров в одном месте.",
  },
  {
    id: "apply",
    number: 2,
    title: "Оставляете заявку",
    description:
      "Заполняете короткую форму — мы подбираем подходящее предложение.",
  },
  {
    id: "receive",
    number: 3,
    title: "Получаете карту/деньги",
    description:
      "Банк связывается с вами и оформляет продукт на прозрачных условиях.",
  },
];
