// Корректировка сигналов недели 2026-12-20 по событиям 14–20.12.2026:
// значения критериев больше не копия 2026-12-13, а отражают заголовки
// источников недели (кибератака ФСБ на энергосектор, ядерные сигналы РФ/КНДР,
// атаки на танкеры в Ормузе, учения вокруг Тайваня, перемирие на Рождество,
// обмен пленными, дипломатический кризис Индия–Пакистан).
import { readFileSync, writeFileSync } from 'fs';

const root = process.cwd();
const WEEK = '2026-12-20';
const input = JSON.parse(readFileSync(`${root}/calc/input/${WEEK}.json`, 'utf8'));

const updates = {
  'D1.2': 0.67, // China concludes drills around Taiwan; US Army tank tests
  'D2.3': 0.67, // Russia loads ICBM into silo, test launch; NK missile tests; nuclear satellite
  'D3.1': 0.67, // Pakistan and India summon diplomats over border killing
  'D3.5': 0.67, // Ukraine, Cuba, Venezuela prisoner releases
  'D4.4': 1.0,  // Iran hits at least eight oil tankers; Hormuz blockade
  'D4.6': 0.67, // Oil prices spike as Hormuz tanker attacks disrupt shipping
  'D5.2': 0.67, // UK blames Russia's FSB for energy-sector cyberattack
  'D6.1': 0.67, // heightened mobilisation posture (Ukraine/Russia)
  'D6.3': 0.67, // war-economy reorientation continues
  'D7.1': 1.0,  // involvement of new states (India–Pakistan, DPRK)
  'D7.3': 1.0,  // new fronts: Taiwan drills, India–Pakistan border crisis
  'D7.4': 0.33, // third-party exit signals weak amid continued mediation
  'D8.1': 0.67, // Russia agrees to another holiday ceasefire on Catholic Christmas
  'D9.3': 0.67, // Hormuz tanker attacks / shipping insurance stress
};

for (const [id, value] of Object.entries(updates)) {
  const c = input.criteria[id];
  if (!c) throw new Error(`нет критерия ${id}`);
  if (Array.isArray(c.events)) {
    // счётные критерии не трогаем: value не применим
    continue;
  }
  c.value = value;
}

writeFileSync(`${root}/calc/input/${WEEK}.json`, JSON.stringify(input, null, 2) + '\n', 'utf8');
console.log('Обновлены значения:', Object.keys(updates).length, 'критериев');
