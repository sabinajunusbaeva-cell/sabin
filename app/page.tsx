'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const chapters = [
  { id: 1, title: 'Глава первая. Дом у воды', text: ['Поезд пришёл на станцию, когда город уже погасил последние окна. Марина вышла на пустой перрон и вдохнула запах мокрых досок, соли и далёкого дождя.', 'Дом её детства стоял у самой бухты. Он ждал на краю узкой улицы, за садом, где яблони помнили каждую весну. В окне горел свет — тёплый, янтарный, будто кто-то поставил свечу внутри старой фотографии.', 'Марина не была здесь семь лет. Она думала, что возвращение будет похоже на открытие давно запертой двери. Но дверь оказалась приоткрыта, и из неё доносился шум моря.'] },
  { id: 2, title: 'Глава вторая. Письма без адреса', text: ['Утром Марина нашла на кухонном столе жестяную коробку. Внутри лежали письма, перевязанные выцветшей синей лентой. На конвертах не было адресов — только даты и короткие названия: «Май», «Отлив», «Первый снег».', 'Почерк принадлежал матери. Марина узнала его сразу: буквы немного наклонялись влево, словно торопились рассказать что-то важное. Она выбрала самое верхнее письмо и осторожно расправила сгиб.'] },
  { id: 3, title: 'Глава третья. Отлив', text: ['К вечеру море отступило так далеко, что обнажились камни, обычно скрытые водой. Между ними поблёскивали ракушки и стеклянные шарики, отполированные временем.', 'Старый смотритель маяка говорил, что у каждой вещи есть свой берег. Надо только дождаться правильной воды. Марина тогда смеялась. Теперь она стояла на мокром песке и понимала: иногда возвращение — это не шаг назад, а возможность наконец увидеть то, что было рядом.'] },
  { id: 4, title: 'Глава четвёртая. Свет в окне', text: ['Когда стемнело, Марина зажгла лампу в комнате на втором этаже. Свет лёг на улицу золотым прямоугольником. За окном шумела бухта, и дом медленно привыкал к новому дыханию.', 'Она открыла последнее письмо. В нём было всего несколько строк — не объяснение, не прощание, а приглашение жить дальше. Марина сложила лист и впервые за много лет почувствовала, что ей не нужно спешить.'] },
];

type Settings = { dark: boolean; size: number; width: number };

export default function Home() {
  const [chapter, setChapter] = useState(1);
  const [settings, setSettings] = useState<Settings>({ dark: false, size: 19, width: 680 });
  const [openSettings, setOpenSettings] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('quiet-book-settings');
      if (saved) setSettings(JSON.parse(saved));
      const progress = localStorage.getItem('quiet-book-chapter');
      if (progress) setChapter(Math.min(chapters.length, Math.max(1, Number(progress))));
    } catch { /* storage may be disabled */ }
  }, []);
  useEffect(() => { try { localStorage.setItem('quiet-book-settings', JSON.stringify(settings)); } catch {} }, [settings]);
  useEffect(() => { try { localStorage.setItem('quiet-book-chapter', String(chapter)); } catch {} }, [chapter]);
  const current = chapters[chapter - 1];
  const update = (patch: Partial<Settings>) => setSettings(s => ({ ...s, ...patch }));

  return <main className={settings.dark ? 'site dark' : 'site'}>
    <header className="topbar"><Link className="wordmark" href="#home">ТИХАЯ ГАВАНЬ<span>КНИГА ДЛЯ НЕСПЕШНОГО ЧТЕНИЯ</span></Link><nav><a href="#book">О книге</a><a href="#contents">Содержание</a><button className="theme-button" onClick={() => update({ dark: !settings.dark })} aria-label="Переключить тему">{settings.dark ? '☼' : '◐'}</button></nav></header>
    <section className="hero" id="home"><div className="hero-copy"><p className="eyebrow">РОМАН · 4 ГЛАВЫ · 18 МИНУТ</p><h1>Иногда дорога<br/>домой начинается<br/><em>с тишины.</em></h1><p className="intro">Тёплая история о памяти, море и вещах, которые мы понимаем, только когда возвращаемся.</p><a className="read-button" href="#reader" onClick={() => setChapter(chapter)}>Продолжить чтение <span>→</span></a><p className="author">КНИГА <b>«Тихая гавань»</b> <i>·</i> АЛИСА ВЕТРОВА</p></div><div className="cover-wrap"><div className="cover"><span className="cover-top">РОМАН О ВОЗВРАЩЕНИИ</span><div className="cover-art"><div className="sun"/><div className="horizon"/><div className="sea sea-one"/><div className="sea sea-two"/><div className="boat"/></div><div className="cover-title">Тихая<br/>гавань</div><div className="cover-bottom">АЛИСА ВЕТРОВА</div></div><span className="cover-caption">ИСТОРИЯ, КОТОРАЯ ОСТАЁТСЯ РЯДОМ</span></div><span className="hero-index">01 — 04</span></section>
    <section className="details" id="book"><div><span className="section-label">01 / О КНИГЕ</span><h2>У каждого есть<br/>место, куда можно<br/><em>вернуться.</em></h2></div><div className="description"><p>После долгого отсутствия Марина приезжает в приморский город, где прошло её детство. В старом доме она находит письма, оставленные матерью, — и начинает собирать историю, которую когда-то не смогла услышать.</p><p>«Тихая гавань» — камерный роман о связи поколений, принятии прошлого и маленьком мужестве начать заново.</p><div className="meta"><div><span>ЖАНР</span><b>Современная проза</b></div><div><span>ЧТЕНИЕ</span><b>Около 18 минут</b></div><div><span>ЯЗЫК</span><b>Русский</b></div></div></div></section>
    <section className="reading" id="reader"><div className="reader-heading"><span className="section-label">02 / ЧТЕНИЕ</span><button className="settings-toggle" onClick={() => setOpenSettings(!openSettings)}>{openSettings ? 'Закрыть настройки −' : 'Настроить чтение +'}</button></div>{openSettings && <div className="settings"><label>Размер текста <input type="range" min="16" max="25" value={settings.size} onChange={e => update({ size: Number(e.target.value) })}/><span>{settings.size}px</span></label><label>Ширина строки <input type="range" min="540" max="820" step="20" value={settings.width} onChange={e => update({ width: Number(e.target.value) })}/><span>{settings.width}px</span></label><button onClick={() => update({ dark: !settings.dark })}>{settings.dark ? 'Светлая тема' : 'Тёмная тема'}</button></div>}<div className="progress-line"><span style={{ width: `${(chapter / chapters.length) * 100}%` }}/></div><div className="chapter-meta"><span>ГЛАВА {String(chapter).padStart(2, '0')}</span><span>{Math.round(chapter / chapters.length * 100)}% КНИГИ</span></div><article className="chapter" style={{ maxWidth: `${settings.width}px`, fontSize: `${settings.size}px` }}><h2>{current.title}</h2>{current.text.map((p, i) => <p key={i}>{p}</p>)}</article><div className="chapter-nav"><button disabled={chapter === 1} onClick={() => setChapter(chapter - 1)}>← Предыдущая</button><a href="#contents">Содержание</a><button disabled={chapter === chapters.length} onClick={() => setChapter(chapter + 1)}>Следующая →</button></div></section>
    <section className="contents" id="contents"><div><span className="section-label">03 / СОДЕРЖАНИЕ</span><h2>Путь к <em>берегу.</em></h2></div><div className="chapter-list">{chapters.map((item, i) => <button className={chapter === item.id ? 'chapter-row active' : 'chapter-row'} key={item.id} onClick={() => { setChapter(item.id); document.getElementById('reader')?.scrollIntoView({ behavior: 'smooth' }); }}><span className="row-number">0{item.id}</span><span className="row-title">{item.title}</span><span className="row-time">{i === 0 ? '4' : '3'} мин</span><span className="row-arrow">↗</span></button>)}</div></section><footer><span>ТИХАЯ ГАВАНЬ</span><span>ХОРОШЕГО ЧТЕНИЯ · АЛИСА ВЕТРОВА</span><a href="#home">НАВЕРХ ↑</a></footer>
  </main>;
}
