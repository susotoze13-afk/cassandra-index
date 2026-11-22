// Страновый оверлей недели 2026-11-22 (ADR 0067) — по новой разметке §4.
// Критерий → ISO2-страны (таксономия 2.0) + факт-основание + url источников
// недели. Пишет calc/input/countries/2026-11-22.json.
import { readFileSync, writeFileSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-11-22';
const input = JSON.parse(readFileSync(root + '/calc/input/' + WEEK + '.json', 'utf8'));
const byId = new Map(input.sources.map((s) => [s.id, s]));
const url = (id) => {
  const s = byId.get(id);
  if (!s) throw new Error('нет источника: ' + id);
  return s.url;
};

const rows = {
  'D1.1': {
    countries: ['IR', 'PS'],
    basis: 'Перемещения войск и морские операции: танки ЦАХАЛ пересекли «жёлтую линию» в центральной Газе; Иран провёл одну из самых интенсивных операций в Ормузском проливе.',
    sources: ['guardian-gaza-tanks', 'tass-hormuz-operations'],
  },
  'D1.3': {
    countries: ['RU', 'UA'],
    basis: 'Военная логистика как цель: российские силы ударили по энергообъекту и сухогрузу ВСУ; удары Украины по Крымскому мосту затрудняют российскую логистику.',
    sources: ['tass-kyiv-energy', 'japantimes-crimea-logistics'],
  },
  'D1.4': {
    countries: ['UA', 'BH', 'IR', 'PS'],
    basis: 'Боевые действия: удары по Киеву с повреждением посольств Австрии и Нидерландов, взрыв во Львове; атака КСИР на базы США в Бахрейне; удар по автомобилю в Газе.',
    sources: ['africanews-embassies-kyiv', 'africanews-lviv-explosion', 'belta-bahrain-strike', 'al-monitor-gaza-strike'],
  },
  'D1.5': {
    countries: ['BH', 'IR'],
    basis: 'Стратегические системы: ИКГС атаковала два радара Patriot США в Бахрейне; Бахрейн сообщил об ударе по промышленному объекту; интенсивные операции Ирана в Ормузе.',
    sources: ['tass-bahrain-patriot', 'aljazeera-bahrain-iran', 'tass-hormuz-operations'],
  },
  'D1.6': {
    countries: ['RU', 'UA'],
    basis: 'Замеренный ноль: подтверждённого разведения сил нет — Россия восстановила движение по Крымскому мосту после украинских ударов.',
    sources: ['tass-crimea-bridge', 'japantimes-crimea-logistics'],
  },
  'D2.1': {
    countries: ['IR', 'US'],
    basis: 'Ядерная сигнальная риторика: иранский депутат заявил, что Иран фактически вне ДНЯО после ударов по ядерным объектам; Трамп говорит о «постоянной» сделке.',
    sources: ['tass-iran-npt', 'hindustantimes-trump-nuclear'],
  },
  'D2.2': {
    countries: ['IR'],
    basis: 'Изменение ядерного статуса: Иран фактически больше не член ДНЯО после ударов по ядерным объектам; Вэнс не подтвердил близость Ирана к оружию.',
    sources: ['tass-iran-npt', 'guardian-vance-nuclear'],
  },
  'D2.4': {
    countries: ['IR', 'US'],
    basis: 'Замеренный ноль: публичного повышения готовности ядерных сил нет — Вэнс не поддержал заявление Трампа о близости Ирана к оружию.',
    sources: ['guardian-vance-nuclear', 'hindustantimes-trump-nuclear', 'tass-iran-npt'],
  },
  'D3.2': {
    countries: ['IR', 'US'],
    basis: 'Несовместимые требования: открытие Ормуза не обсуждается до выполнения требований Ирана; ядерные переговоры США—Иран в тупике; Трамп называет условия неприемлемыми.',
    sources: ['tass-hormuz-reopen', 'hindustantimes-iran-deadlock', 'al-monitor-iran-diplomacy'],
  },
  'D3.3': {
    countries: ['MM', 'IL', 'GB', 'RU'],
    basis: 'Санкционные и международно-правовые решения: ИСС признал обращение с рохинджа геноцидом; Британия ввела санкции, Израиль отложил контракты по поселениям; после санкций ЕС ушёл CEO Wildberries.',
    sources: ['guardian-myanmar-icj', 'guardian-uk-israel-sanctions', 'straitstimes-wildberries'],
  },
  'D3.4': {
    countries: ['CN', 'US', 'RU', 'UA'],
    basis: 'Переговоры и посредничество: саммит Трамп—Си—Путин на APEC с рамкой реформ ООН; Зеленский допустил новый раунд на G-20; Трамп говорит о хороших переговорах с Путиным.',
    sources: ['aa-apec-peace', 'tass-apec-un-reforms', 'washingtonpost-zelensky-g20', 'al-monitor-trump-putin'],
  },
  'D4.1': {
    countries: ['RU', 'IL', 'CN', 'US', 'SK'],
    basis: 'Санкции и экспортные ограничения: ЕС — Wildberries, Британия — поселения Израиля, Калифорния расследует экспорт чипов Nvidia в Китай, Словакия отказалась от кредита ЕС для Украины.',
    sources: ['straitstimes-wildberries', 'guardian-uk-israel-sanctions', 'guardian-nvidia-probe', 'belta-slovakia-credit'],
  },
  'D4.2': {
    countries: ['US', 'SK'],
    basis: 'Бюджетные решения: ЕС перераспределяет расходы в пользу Украины, Трамп предупреждает о потолке госдолга США, компании направляют возвраты тарифов на премии.',
    sources: ['belta-eu-budget', 'belta-debt-ceiling', 'hindustantimes-tariff-refunds'],
  },
  'D4.3': {
    countries: ['US', 'CN'],
    basis: 'Разрыв цепочек поставок: расследование экспорта чипов Nvidia в Китай, бухгалтерское расследование Nvidia, тезис о проигранной торговой войне США—Китай.',
    sources: ['guardian-nvidia-probe', 'straitstimes-nvidia-accounting', 'tass-trade-war'],
  },
  'D4.4': {
    countries: ['IR', 'BH'],
    basis: 'Блокировка торговых путей: танкеры поражены в Ормузском проливе, Иран провёл интенсивные операции, открытие пролива увязано с требованиями Ирана.',
    sources: ['al-monitor-hormuz-tanker', 'tass-hormuz-operations', 'tass-hormuz-reopen'],
  },
  'D4.6': {
    countries: ['US', 'CN'],
    basis: 'Стресс рынков: Nasdaq стёр все прибыли 2026 года, Nvidia потеряла 14 % за неделю и вышла из тройки самых дорогих компаний, Anthropic провёл рекордное IPO на худшей неделе Уолл-стрит.',
    sources: ['guardian-nasdaq-erase', 'cnbc-nvidia-plunge', 'tass-nvidia-drop', 'cnbc-anthropic-ipo'],
  },
  'D5.1': {
    countries: ['RU', 'IR', 'US'],
    basis: 'Эскалационная риторика: тезис «США не выиграть торговую или горячую войну с Китаем», Ормуз до выполнения требований Ирана, «неприемлемые» условия США.',
    sources: ['tass-trade-war', 'tass-hormuz-reopen', 'al-monitor-iran-diplomacy'],
  },
  'D5.2': {
    countries: ['US', 'GB', 'AT', 'IR'],
    basis: 'Кибероперации: взлом базы ФБР NCIC, наступательные операции Британии против России, Китая, Ирана и КНДР, утечка данных МИД Австрии, атака на Carnegie Endowment и плотину Алгонквин.',
    sources: ['aljazeera-fbi-ncic', 'aa-uk-cyber-offensive', 'belta-austria-cyber', 'hindustantimes-carnegie-hack', 'hindustantimes-algonquin-hack'],
  },
  'D6.2': {
    countries: ['PS', 'UA', 'ET'],
    basis: 'Эвакуация и убежища: перемещённые семьи в Газе готовятся к зиме, станции киевского метро стали ночлежками, около 700 тыс. перемещены конфликтом на юге Эфиопии.',
    sources: ['guardian-gaza-displaced', 'africanews-kyiv-shelters', 'africanews-ethiopia-displaced', 'un-wfp-hunger'],
  },
  'D7.2': {
    countries: ['UA', 'PL', 'RU', 'FI'],
    basis: 'Атаки вне основного театра: повреждены посольства в Киеве, российские ракеты попали на территорию Польши, атака на российское судно в Балтийском море, удары по Крымскому мосту.',
    sources: ['africanews-embassies-kyiv', 'washingtonpost-poland-missiles', 'tass-baltic-ship', 'japantimes-crimea-logistics'],
  },
  'D7.3': {
    countries: ['PL', 'RU', 'FI'],
    basis: 'Расширение театра: ракетный инцидент на территории Польши и атака на российское судно в Балтийском море.',
    sources: ['washingtonpost-poland-missiles', 'tass-baltic-ship'],
  },
  'D7.4': {
    countries: ['SK', 'US'],
    basis: 'Выход третьих сторон: Словакия отказалась участвовать в кредите ЕС для Украины; Трамп не даёт гарантий безопасности.',
    sources: ['belta-slovakia-credit', 'al-monitor-trump-putin'],
  },
  'D8.4': {
    countries: ['PL', 'BH'],
    basis: 'Замеренный ноль: устойчивого снижения интенсивности нет — ракеты на территории Польши и удар КСИР по базам в Бахрейне.',
    sources: ['washingtonpost-poland-missiles', 'belta-bahrain-strike'],
  },
  'D9.2': {
    countries: ['RU', 'SK'],
    basis: 'Финансовая изоляция: CEO Wildberries ушёл после санкций ЕС; Словакия отказалась от кредита ЕС для Украины.',
    sources: ['straitstimes-wildberries', 'belta-slovakia-credit'],
  },
  'D9.3': {
    countries: ['IR', 'BH', 'OM'],
    basis: 'Транспорт и страхование: танкеры поражены в Ормузе, интенсивные операции Ирана, экологический заплыв через пролив.',
    sources: ['al-monitor-hormuz-tanker', 'tass-hormuz-operations', 'al-monitor-hormuz-env'],
  },
  'D9.4': {
    countries: ['US', 'CN'],
    basis: 'Стратегическое накопление: американские нефтяники ускоряются при падении цен, полярный вихрь угрожает истощённым запасам газа, инвестиции в сети, призыв Си к энергобезопасности.',
    sources: ['oilprice-drillers', 'cnbc-gas-stocks', 'oilprice-power-grid', 'scmp-apec-energy'],
  },
  'D9.7': {
    countries: ['CN', 'US'],
    basis: 'Снятие «тихих» мер: призыв Си защитить энергобезопасность и дискуссия о нефтяном избытке — слабый деэскалационный сигнал.',
    sources: ['scmp-apec-energy', 'oilprice-oil-glut'],
  },
};

const criteria = {};
for (const [id, row] of Object.entries(rows)) {
  criteria[id] = { countries: row.countries, basis: row.basis, sources: row.sources.map(url) };
}
const overlay = { week: WEEK, criteria };
writeFileSync(root + '/calc/input/countries/' + WEEK + '.json', JSON.stringify(overlay, null, 2), 'utf8');
console.log('оверлей записан:', Object.keys(criteria).length, 'критериев');
