const RULES: Array<[string, string[]]> = [
  ["Продукты", ["żabka", "zabka", "biedronka", "lidl", "aldi", "kaufland", "carrefour", "auchan", "dino", "stokrotka", "lewiatan", "spolem", "społem"]],
  ["Кафе и рестораны", ["mcdonald", "kfc", "burger", "restaur", "pizz", "kebab", "glovo", "pyszne", "wolt", "starbucks", "costa", "kaw", "bistro", "sushi"]],
  ["Транспорт", ["orlen", "circle k", "shell", "bp ", "mpk", "ztm", "jakdojade", "uber", "bolt", "pkp", "koleje", "intercity", "parking", "autostrada"]],
  ["Покупки", ["allegro", "amazon", "zalando", "empik", "rossmann", "hebe", "pepco", "action", "ikea", "media expert", "rtv euro", "castorama", "leroy", "decathlon", "smyk", "ccc", "sinsay", "reserved", "temu", "aliexpress"]],
  ["Подписки", ["netflix", "spotify", "youtube", "apple.com", "google one", "disney", "hbo", "max.com", "canal+", "openai", "chatgpt"]],
  ["Здоровье", ["apteka", "pharm", "luxmed", "medicover", "enel-med", "przychodnia", "dentysta", "stomatolog"]],
  ["Счета и связь", ["play", "orange", "t-mobile", "plus.pl", "tauron", "pge", "enea", "energa", "netia", "upc", "vectra", "czynsz", "gaz "]],
  ["Переводы", ["przelew", "blik p2p", "перевод"]],
  ["Наличные", ["bankomat", "wypłata got", "wyplata got", "atm"]],
];

export function categorize(description: string): string {
  const text = description.toLowerCase();
  for (const [category, keywords] of RULES) {
    if (keywords.some((k) => text.includes(k))) return category;
  }
  return "Другое";
}
