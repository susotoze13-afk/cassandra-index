// Оверлей стран недели 2026-11-29 (ADR 0067): calc/input/countries/2026-11-29.json.
// URL берутся из входа недели по id источников; ISO2 — только из whitelist таксономии 2.0.
import { readFileSync, writeFileSync } from 'node:fs';
import { validateCountryOverlay } from '../../country-layer.js';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-11-29';
const input = JSON.parse(readFileSync(root + `/calc/input/${WEEK}.json`, 'utf8'));
const ref = JSON.parse(readFileSync(root + '/data/regions/reference.json', 'utf8'));
const urlById = new Map(input.sources.map((s) => [s.id, s.url]));
const u = (...ids) => ids.map((id) => {
  const url = urlById.get(id);
  if (!url) throw new Error('нет источника: ' + id);
  return url;
});

const criteria = {
  'D1.1': { countries: ['US', 'IR', 'LY', 'RU'],
    basis: 'Морская блокада иранских портов: США выводят из строя суда у Ирана; российская флотилия развернулась к Ливии после потопления корабля в Бенгази.',
    sources: u('ap-blockade-ship', 'almon-us-disables', 'africanews-flotilla') },
  'D1.3': { countries: ['UA', 'RU', 'DE'],
    basis: 'Удары по мостам, энергетике и железной дороге Украины; падение заполнения газовых хранилищ Германии до 54,5 %.',
    sources: u('tv24-strike-tactics', 'euronews-ukraine-strikes', 'belta-germany-gas') },
  'D1.4': { countries: ['UA', 'RU', 'AF', 'MM', 'PS', 'NE', 'AL'],
    basis: '«Нептуны» по аэродрому с Су-34, удары по энергетике и ж/д с погибшими, взрыв в школе в Афганистане, удар по свадьбе в Мьянме, удар по медикам в Газе, атака в Нигере, столкновения в Албании.',
    sources: u('nv-neptune-airfield', 'euronews-ukraine-strikes', 'almon-afghan-school', 'scmp-myanmar-wedding', 'france24-msf-gaza', 'africanews-niger-attack', 'politico-albania') },
  'D1.5': { countries: ['RU', 'US', 'JP', 'FR'],
    basis: 'Ввод в строй АПЛ «Пермь» с «Цирконами», первая батарея Dark Eagle в США, развёртывание японских Type 25/HVGP, французская «Де Грасс».',
    sources: u('ua-perm', 'sofx-dark-eagle', 'defenceua-japan-type25', 'thedefensepost-degrasse') },
  'D1.6': { countries: ['UG', 'CD', 'KP', 'AM', 'CA'],
    basis: 'Вывод угандийских войск из восточной ДР Конго, пауза поставок ракет КНДР, мирные шаги Армении и Азербайджана, возвращение канадской подлодки Corner Brook из шестимесячного развёртывания.',
    sources: u('africanews-uganda-withdraw', 'fakti-nk-pause', 'apa-pashinyan-peace', 'bairdmaritime-canadian-sub') },
  'D2.1': { countries: ['RU', 'IR'],
    basis: 'Российский дипломат: «всё ближе к ядерной войне»; Иран пригрозил «сокрушительным» ответом за удары по ядерным объектам.',
    sources: u('danas-nuclear-war', 'timesofindia-iran-threat') },
  'D2.2': { countries: ['IR', 'US'],
    basis: 'Иран отверг инспекции ООН повреждённых ядерных объектов («протокола нет») на фоне разговоров о выходе из ДНЯО.',
    sources: u('yahoo-iran-alltools', 'fakti-iran-npt') },
  'D2.3': { countries: ['RU', 'US', 'IR'],
    basis: 'Предупреждение о ядерном спутнике России, программа ядерной SLCM ВМС США, перезапуск иранской АЭС «Росатомом».',
    sources: u('hromadske-satellite', 'scmp-slbm', 'eadaily-rosatom') },
  'D2.4': { countries: ['RU'],
    basis: 'Измеренный ноль: публичного повышения готовности ядерных сил нет; тревога НАТО по космическому оружию — разведоценка, не режим готовности.',
    sources: u('hromadske-satellite', 'uza-nato-space') },
  'D3.1': { countries: ['TR', 'GE', 'CD', 'UG'],
    basis: 'Турция вызвала посла Грузии после беспорядков на матче в Батуми; Киншаса вызвала угандийского дипломата на фоне напряжённости вокруг восточной ДР Конго.',
    sources: u('civil-turkey-summons', 'africanews-drc-uganda') },
  'D3.2': { countries: ['IR', 'US'],
    basis: 'Ормуз «за два дня» в обмен на снятие блокады; «все инструменты» против блокады; «сокрушительный» ответ за ядерные объекты.',
    sources: u('marineinsight-hormuz-offer', 'yahoo-iran-alltools') },
  'D3.3': { countries: ['RU', 'MM', 'TJ', 'GB'],
    basis: '22-й пакет санкций ЕС против России, британские санкции по Мьянме после решения МС ООН, выход Таджикистана из МУС.',
    sources: u('reuters-eu22', 'thediplomat-uk-myanmar', 'thediplomat-tajikistan-icc') },
  'D3.4': { countries: ['AM', 'AZ', 'IL', 'PS', 'UA', 'US'],
    basis: 'Конституционная инициатива Пашиняна и новый раунд мирных переговоров, обмен заложниками Израиль—ХАМАС, брифинг Уиткоффа сенату США по Украине.',
    sources: u('ap-armenia-constitution', 'aol-armenia-talks', 'wion-hostage-swap', 'belta-witkoff') },
  'D3.5': { countries: ['IL', 'PS', 'UA', 'SO', 'IN'],
    basis: 'Обмен заложников на пленных, воссоединение детей в Украине, предотвращённый голод в Байдоа, призыв Индии в Совбезе ООН.',
    sources: u('wion-hostage-swap', 'france24-children-reunited', 'ftlsomalia-baidoa', 'mathrubhumi-india-unsc') },
  'D4.1': { countries: ['RU', 'MM', 'IN', 'US'],
    basis: '22-й пакет ЕС (60 банков из SWIFT), британские санкции по Мьянме, тарифное предложение США Индии до 25 %.',
    sources: u('reuters-eu22', 'thediplomat-uk-myanmar', 'hindubusinessline-tariff') },
  'D4.2': { countries: ['UA', 'US', 'FR'],
    basis: 'Помощь Украине на 45 млрд евро в бюджетной битве ЕС, программа ядерной SLCM, французский запас редкоземов.',
    sources: u('euronews-eu-budget', 'scmp-slbm', 'uza-france-rare-earth') },
  'D4.3': { countries: ['IR', 'ID', 'IN'],
    basis: 'Горящий танкер в Ормузе, нефтяной скачок 64 % по оценке РБИ, топливный кризис в Индонезии.',
    sources: u('aljazeera-iran-live', 'tradingview-oil-surge', 'oilprice-indonesia') },
  'D4.4': { countries: ['IR', 'US', 'RU'],
    basis: 'Вывод судов из строя при блокаде Ирана, изъятие United Fidelity, запрет ЕС на танкеры со страховкой РФ.',
    sources: u('ap-blockade-ship', 'mediaite-centcom', 'bairdmaritime-tanker-ban') },
  'D4.6': { countries: ['US', 'FR', 'CA', 'IR'],
    basis: 'Нефть +64 % на ближневосточном конфликте, крах United Fidelity, S&P может понизить рейтинг Франции, профицит Альберты.',
    sources: u('tradingview-oil-surge', 'scmp-united-fidelity', 'france24-sp-france', 'cbc-alberta-oil') },
  'D5.1': { countries: ['IR', 'RU', 'CN', 'TW'],
    basis: '«Америка проиграла войну» (ВМС Ирана), «всё ближе к ядерной войне» (МИД РФ), «воссоединение не остановить» (КНР после выборов на Тайване).',
    sources: u('hindustantimes-iran-navy', 'danas-nuclear-war', 'reuters-taiwan-reunification') },
  'D5.2': { countries: ['GB', 'CH', 'US', 'KR'],
    basis: 'Взлом британского DWP с остановкой выплат, первые атаки ИИ-агентов в Швейцарии, атаки на порты США, утечка данных в Корее.',
    sources: u('danas-dwp-hack', 'cyberpress-swiss-ai', 'ednews-us-ports', 'belta-korea-breach') },
  'D5.3': { countries: ['CN', 'TW', 'IR'],
    basis: 'Китайское вмешательство в выборы на Тайване и преследование критиков, взаимные обвинения в «ложном флаге» по Кувейту.',
    sources: u('thediplomat-taiwan-interference', 'counteroffensive-taiwan', 'nypost-iran-falseflag') },
  'D6.1': { countries: ['UA', 'GB', 'FR', 'MD'],
    basis: 'Лагеря для военнопленных в Украине, подготовка 100 тыс. резервистов в Британии, скандал о французских войсках, вербовка российских наёмников в Молдове для «пополнения» фронта.',
    sources: u('mezha-pow-camps', 'defence24-britain', 'voennoedelo-france', 'ziare-moldova-mercenaries') },
  'D6.2': { countries: ['GR', 'CZ', 'UA'],
    basis: 'Сотни мигрантов на греческих островах за 48 часов, ужесточение условий пребывания украинцев в Чехии.',
    sources: u('aljazeera-greek-migrants', 'belta-czech-ukrainians') },
  'D6.4': { countries: ['SS', 'AM', 'AZ'],
    basis: 'Южный Судан отменил ЧП в четырёх регионах, мирные шаги Армении—Азербайджана; контр-сигнал — перенос выборов в Гвинее-Бисау.',
    sources: u('africanews-south-sudan', 'apa-pashinyan-peace') },
  'D7.1': { countries: ['UA', 'LY', 'FR'],
    basis: 'Удар Украины по российским судам в Ливии — вход в новый театр; сообщения о развёртывании французских войск на Украине.',
    sources: u('africanews-meloni-libya', 'africanews-italy-libya', 'voennoedelo-france') },
  'D7.2': { countries: ['UA', 'LY', 'SA', 'YE', 'KW', 'GB'],
    basis: 'Удары по судам в Ливии, ракета хуситов по Эр-Рияду, удар дрона по Кувейту, дроны над британской авиабазой.',
    sources: u('africanews-italy-libya', 'cryptobriefing-houthi-riyadh', 'africanews-iran-kuwait', 'almon-uk-airbase') },
  'D7.3': { countries: ['UA', 'LY', 'DZ'],
    basis: 'Алжир осуждает «перекидывание» украинской войны в Ливию после потопления российского корабля в Бенгази.',
    sources: u('africanews-algeria-spillover', 'africanews-flotilla') },
  'D7.4': { countries: ['KP', 'RU', 'UG', 'CD', 'AM'],
    basis: 'Пауза поставок ракет КНДР России, вывод войск Уганды из ДРК, замена российских пограничников в Армении.',
    sources: u('fakti-nk-pause', 'africanews-uganda-withdraw', 'kyivpost-armenia-border') },
  'D8.2': { countries: ['AM', 'AZ', 'IL', 'PS'],
    basis: 'Конституционная инициатива и транзитный маршрут Армения—Азербайджан, обмен заложниками Израиль—ХАМАС.',
    sources: u('ap-armenia-constitution', 'euronews-armenia-transit', 'wion-hostage-swap') },
  'D8.4': { countries: ['FR', 'SO'],
    basis: 'Снижение числа участников протестов во Франции, предотвращённый риск голода в Байдоа.',
    sources: u('danas-france-protests', 'ftlsomalia-baidoa') },
  'D9.1': { countries: ['UG', 'GB'],
    basis: 'Первые испытания мРНК-вакцины от Эболы в Уганде, почти двукратный рост госпитализаций от гриппа в Британии.',
    sources: u('africanews-uganda-ebola', 'ladbible-flu-uk') },
  'D9.2': { countries: ['RU', 'US'],
    basis: '60 банков из SWIFT в 22-м пакете ЕС, крупнейшее с 2024 года банкротство United Fidelity в США.',
    sources: u('greekcitytimes-eu22', 'scmp-united-fidelity') },
  'D9.3': { countries: ['IR', 'RU', 'DE', 'ID'],
    basis: 'Запрет на танкеры со страховкой РФ, горящий танкер в Ормузе, газовые хранилища Германии на 54,5 %, нефтяной скачок подталкивает Индонезию к повышению цен на субсидируемое топливо.',
    sources: u('bairdmaritime-tanker-ban', 'aljazeera-iran-live', 'belta-germany-gas', 'oilprice-indonesia') },
  'D9.4': { countries: ['FR', 'DE', 'CA'],
    basis: 'Редкоземельный запас Франции, газовые хранилища Германии, нефтяная рента Альберты.',
    sources: u('uza-france-rare-earth', 'belta-germany-gas', 'cbc-alberta-oil') },
  'D9.5': { countries: ['GB', 'UA', 'MD', 'FR'],
    basis: 'Резервисты Британии, лагеря для военнопленных в Украине, вербовка наёмников в Молдове, французские войска.',
    sources: u('defence24-britain', 'mezha-pow-camps', 'ziare-moldova-mercenaries') },
  'D9.6a': { countries: ['UA', 'GE'],
    basis: 'Украина ограничивает освещение российских ударов, сотни нарушений против медиа в Грузии.',
    sources: u('france24-ukraine-media', 'civil-ti-media') },
  'D9.7': { countries: ['SS', 'AM', 'AZ'],
    basis: 'Снятие ЧП в Южном Судане, мирные шаги Армении—Азербайджана (транзитный маршрут, конституционная инициатива).',
    sources: u('africanews-south-sudan', 'apa-pashinyan-peace', 'euronews-armenia-transit') },
};

const overlay = { week: WEEK, criteria };
const errors = validateCountryOverlay(overlay, input, ref);
if (errors.length) {
  console.error('ОШИБКИ ОВЕРЛЕЯ:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}
writeFileSync(root + `/calc/input/countries/${WEEK}.json`, JSON.stringify(overlay, null, 2), 'utf8');
console.log('overlay ok:', Object.keys(criteria).length, 'критериев');
