"use client";

import { useMemo, useState } from "react";
import { Activity, BarChart3, CalendarDays, Check, ChevronLeft, ChevronRight, CircleUserRound, Heart, Home, Menu, Moon, NotebookPen, Settings, Sun, Users, X } from "lucide-react";

const themes = [
  { name: "Тёплая", bg: "#fff5e9", panel: "#ffffff", ink: "#4b2d1b", muted: "#f5dfc9", accent: "#d96a27" },
  { name: "Природная", bg: "#f1f5ec", panel: "#ffffff", ink: "#263d2b", muted: "#dce8d4", accent: "#547b50" },
  { name: "Синяя", bg: "#edf5fb", panel: "#ffffff", ink: "#20384e", muted: "#d5e7f4", accent: "#347eaf" },
  { name: "Монохромная", bg: "#f1f1f1", panel: "#ffffff", ink: "#171717", muted: "#dedede", accent: "#292929" },
  { name: "Закатная", bg: "#fff0ee", panel: "#ffffff", ink: "#57242b", muted: "#f3d7d2", accent: "#b83c4b" },
];
const categories = ["Лучший день","Классный день","Хороший день","Необычный день","Любвиобильный день","Обычный день","Так себе день","Грустный день","Утомительный день","Болезнь","Отвратительный день","Худший день"];
const nav = [{ label: "Главная", icon: Home }, { label: "Календарь", icon: CalendarDays }, { label: "Аналитика", icon: BarChart3 }, { label: "Сравнение", icon: Users }, { label: "Заметки", icon: NotebookPen }, { label: "Настройки", icon: Settings }];

export default function Page() {
  const [section, setSection] = useState("Главная");
  const [themeIndex, setThemeIndex] = useState(3);
  const [dark, setDark] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const [note, setNote] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [month, setMonth] = useState(5);
  const theme = themes[themeIndex];
  const colors = dark ? { bg: "#151515", panel: "#222222", ink: "#f5f5f5", muted: "#383838", accent: theme.accent } : theme;
  const monthName = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"][month];
  const days = new Date(2026, month + 1, 0).getDate();
  const firstDay = (new Date(2026, month, 1).getDay() + 6) % 7;
  const average = useMemo(() => { const values = Object.values(ratings); return values.length ? (values.reduce((a,b)=>a+b,0)/values.length).toFixed(1) : "—"; }, [ratings]);
  const count = Object.keys(ratings).length;
  const chooseRating = (value: number) => setRatings(old => ({ ...old, [selectedDay]: value }));
  const card: React.CSSProperties = { background: colors.panel, border: "1px solid "+(dark ? "#333" : "#e8e5e1"), borderRadius: 18, padding: 20 };
  const buttonStyle = (active = false): React.CSSProperties => ({ border: 0, borderRadius: 12, padding: "10px 13px", background: active ? colors.accent : "transparent", color: active ? "#fff" : colors.ink, cursor: "pointer", display: "flex", alignItems: "center", gap: 9, fontWeight: active ? 650 : 500, width: "100%", textAlign: "left" });

  return <main style={{ minHeight: "100vh", background: colors.bg, color: colors.ink, display: "flex", fontFamily: "Arial, sans-serif", transition: "background .2s" }}>
    <aside className={mobileMenu ? "sidebar open" : "sidebar"} style={{ background: colors.panel, borderRight: "1px solid "+(dark?"#333":"#e7e2dc") }}>
      <div style={{ display:"flex",alignItems:"center",gap:12,padding:"22px 18px 30px" }}>
        <img src="./dailymood-avatar.webp" width="42" height="42" style={{borderRadius:12,objectFit:"cover"}} alt="DailyMood"/>
        <div><b style={{fontSize:19,letterSpacing:-.6}}>DailyMood</b><div style={{fontSize:11,opacity:.55,marginTop:3}}>ТВОЙ ГОД В НАСТРОЕНИИ</div></div>
        <button className="mobile-close" onClick={()=>setMobileMenu(false)} aria-label="Закрыть"><X size={20}/></button>
      </div>
      <div style={{padding:"0 12px",display:"grid",gap:6}}>{nav.map(item=>{const Icon=item.icon;return <button key={item.label} style={buttonStyle(section===item.label)} onClick={()=>{setSection(item.label);setMobileMenu(false)}}><Icon size={18}/>{item.label}</button>})}</div>
      <div style={{margin:"auto 18px 20px",fontSize:12,opacity:.55}}>DailyMood · 2026</div>
    </aside>
    <section style={{flex:1,minWidth:0}}>
      <header style={{height:76,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 clamp(16px,4vw,48px)",borderBottom:"1px solid "+(dark?"#333":"#e7e2dc"),background:colors.panel}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}><button className="mobile-menu" onClick={()=>setMobileMenu(true)} aria-label="Меню"><Menu/></button><span style={{fontSize:14,opacity:.6}}>Личный дневник /</span><b>{section}</b></div>
        <div style={{display:"flex",alignItems:"center",gap:16}}><button className="icon-btn" onClick={()=>setDark(!dark)} aria-label="Переключить тему">{dark?<Sun size={19}/>:<Moon size={19}/>}</button><img src="./dailymood-avatar.webp" width="34" height="34" style={{borderRadius:"50%",objectFit:"cover",border:"1px solid "+(dark?"#555":"#ddd")}} alt="Аватар DailyMood"/></div>
      </header>
      <div style={{maxWidth:1180,margin:"0 auto",padding:"clamp(20px,4vw,42px)"}}>
        {section==="Главная" && <><div style={{marginBottom:26}}><div style={{fontSize:13,opacity:.58,marginBottom:8}}>ВОСКРЕСЕНЬЕ, 13 ДЕКАБРЯ 2026</div><h1 style={{fontSize:"clamp(27px,4vw,36px)",margin:"0 0 8px",letterSpacing:-1}}>Хорошо, что ты здесь.</h1><p style={{margin:0,opacity:.62}}>Каждый день — часть твоей истории.</p></div>
          <div className="stats-grid"><div style={card}><div className="eyebrow">ОЦЕНЕНО ДНЕЙ</div><div className="big-number">{count}</div><div className="subtle">из 365 дней</div></div><div style={card}><div className="eyebrow">СРЕДНЯЯ ОЦЕНКА</div><div className="big-number">{average}</div><div className="subtle">по твоим отметкам</div></div><div style={card}><div className="eyebrow">ПРОГРЕСС ГОДА</div><div className="big-number">96%</div><div className="progress"><span style={{width:"96%",background:colors.accent}}/></div></div></div>
          <div className="content-grid" style={{marginTop:20}}><div style={card}><h2 style={{margin:"0 0 6px",fontSize:19}}>Оценка дня</h2><p className="subtle" style={{margin:"0 0 18px"}}>Как прошёл {selectedDay} декабря?</p><div className="rating-grid">{categories.map((label,i)=><button key={label} onClick={()=>chooseRating(i+1)} className="rating-option" style={{borderColor:ratings[selectedDay]===i+1?colors.accent:dark?"#444":"#e8e5e1",background:ratings[selectedDay]===i+1?colors.muted:"transparent",color:colors.ink}}><b>{i+1}</b><span>{label}</span>{ratings[selectedDay]===i+1&&<Check size={15}/>}</button>)}</div></div><div style={{...card,display:"flex",flexDirection:"column",gap:12}}><h2 style={{margin:0,fontSize:19}}>Твоя история</h2><div className="subtle">Запись за выбранный день</div><textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Что запомнилось сегодня?" style={{background:colors.bg,color:colors.ink,border:"1px solid "+(dark?"#444":"#e8e5e1"),borderRadius:12,padding:13,minHeight:140,resize:"vertical",font:"inherit"}}/><div className="subtle" style={{fontSize:12}}>Заметка пока хранится только в этом окне.</div></div></div>
        </>}
        {section==="Календарь" && <><h1 className="page-title">Календарь</h1><div style={{...card,maxWidth:760}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}><button className="icon-btn" onClick={()=>setMonth((month+11)%12)}><ChevronLeft/></button><h2 style={{margin:0}}>{monthName} 2026</h2><button className="icon-btn" onClick={()=>setMonth((month+1)%12)}><ChevronRight/></button></div><div className="calendar-grid">{["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map(x=><b key={x} className="weekday">{x}</b>)}{Array.from({length:firstDay},(_,i)=><span key={"blank"+i}/>)}{Array.from({length:days},(_,i)=>i+1).map(d=><button key={d} onClick={()=>{setSelectedDay(d);setSection("Главная")}} className="calendar-day" style={{background:selectedDay===d?colors.accent:ratings[d]?colors.muted:"transparent",color:selectedDay===d?"#fff":colors.ink,border:ratings[d]?"1px solid "+colors.accent:"1px solid transparent"}}>{d}{ratings[d]&&<i/>}</button>)}</div><p className="subtle" style={{fontSize:12,marginBottom:0}}>Нажми на день, чтобы перейти к его оценке.</p></div></>}
        {section==="Аналитика" && <><h1 className="page-title">Аналитика</h1><div className="stats-grid"><div style={card}><div className="eyebrow">ОЦЕНЕНО ДНЕЙ</div><div className="big-number">{count}</div></div><div style={card}><div className="eyebrow">СРЕДНЯЯ ОЦЕНКА</div><div className="big-number">{average}</div></div><div style={card}><div className="eyebrow">НЕОЦЕНЕНО</div><div className="big-number">{365-count}</div></div></div><div style={{...card,marginTop:20,maxWidth:760}}><h2 style={{fontSize:19,marginTop:0}}>Распределение оценок</h2>{categories.map((name,i)=>{const n=Object.values(ratings).filter(v=>v===i+1).length;return <div key={name} style={{display:"grid",gridTemplateColumns:"minmax(130px,1fr) 3fr 25px",alignItems:"center",gap:12,margin:"13px 0",fontSize:13}}><span>{i+1}. {name}</span><div className="progress"><span style={{width:(count?n/count*100:0)+"%",background:colors.accent}}/></div><b>{n}</b></div>})}</div></>}
        {section==="Настройки" && <><h1 className="page-title">Настройки</h1><div style={{...card,maxWidth:700}}><h2 style={{marginTop:0,fontSize:19}}>Цветовая тема</h2><p className="subtle">Выбери оформление DailyMood.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(115px,1fr))",gap:10}}>{themes.map((t,i)=><button key={t.name} onClick={()=>setThemeIndex(i)} style={{background:t.bg,color:t.ink,border:themeIndex===i?"2px solid "+t.accent:"1px solid #ddd",borderRadius:14,padding:12,cursor:"pointer",textAlign:"left"}}><span style={{display:"flex",gap:4,marginBottom:12}}>{[t.accent,t.muted,t.ink].map(c=><i key={c} style={{width:16,height:16,borderRadius:20,background:c}}/>)}</span><b>{t.name}</b>{themeIndex===i&&<Check size={15} style={{float:"right"}}/>}</button>)}</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:24}}><div><b>Тёмный режим</b><div className="subtle">Отдельное переключение яркости интерфейса</div></div><button className="toggle" onClick={()=>setDark(!dark)} style={{background:dark?colors.accent:"#ccc"}}><i style={{transform:dark?"translateX(20px)":"none"}}/></button></div></div></>}
        {section==="Сравнение" && <><h1 className="page-title">Сравнение</h1><div style={{...card,maxWidth:700}}><Users size={28}/><h2>Ваши истории рядом</h2><p className="subtle">Здесь появится сравнение статистики с другом. Личные заметки останутся приватными — делиться можно будет только выбранными показателями.</p></div></>}
        {section==="Заметки" && <><h1 className="page-title">Заметки</h1><div style={{...card,maxWidth:700}}><NotebookPen size={28}/><h2>Личные воспоминания</h2><p className="subtle">Здесь соберутся записи по дням. Пока заметка доступна только на главной странице текущего сеанса.</p></div></>}
      </div>
    </section>
  </main>;
}
