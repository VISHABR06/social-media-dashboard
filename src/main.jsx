import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AreaChart, Area, BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Bell, BriefcaseBusiness, Camera, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, Compass, FileText, Heart, LayoutDashboard, Menu, MessageCircle, MoreHorizontal, Plus, Send, Settings, Sparkles, Users, X, Zap } from 'lucide-react';
import './styles.css';

const trend = [
  { day: 'Mon', value: 2380 }, { day: 'Tue', value: 2870 }, { day: 'Wed', value: 2610 },
  { day: 'Thu', value: 3430 }, { day: 'Fri', value: 3110 }, { day: 'Sat', value: 4580 }, { day: 'Sun', value: 4890 },
];
const reach = [{ day:'M', value:44 },{ day:'T', value:62 },{ day:'W', value:52 },{ day:'T', value:78 },{ day:'F', value:66 },{ day:'S', value:91 },{ day:'S', value:83 }];

const nav = [
  ['Overview', LayoutDashboard], ['Analytics', Compass], ['Content', FileText], ['Schedule', Clock3], ['Audience', Users],
];

function App(){
  const [active, setActive] = useState('Overview');
  const [range, setRange] = useState('Last 7 days');
  const [toast, setToast] = useState('');
  const [compose, setCompose] = useState(false);
  const [sidebar, setSidebar] = useState(false);
  const notify = (message) => { setToast(message); setTimeout(() => setToast(''), 2600); };
  return <div className="app-shell">
    <aside className={sidebar ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark"><Zap size={18} fill="currentColor"/></div><span>campus<span>connect</span></span><button className="close-side" onClick={()=>setSidebar(false)}><X size={20}/></button></div>
      <div className="workspace"><img src="/images/vishal-singh.jpeg" alt="Vishal Singh"/><div><strong>Vishal Singh</strong><small>Personal workspace</small></div><ChevronDown size={16}/></div>
      <nav>{nav.map(([label, Icon]) => <button key={label} className={active === label ? 'nav-link active' : 'nav-link'} onClick={()=>{setActive(label); setSidebar(false)}}><Icon size={19}/><span>{label}</span>{label === 'Schedule' && <em>3</em>}</button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-link" onClick={()=>notify('Settings opened')}><Settings size={19}/><span>Settings</span></button><button className="nav-link" onClick={()=>notify('Help center opened')}><CircleHelp size={19}/><span>Help & support</span></button><div className="upgrade"><div className="upgrade-icon"><Sparkles size={17}/></div><strong>Unlock more insights</strong><p>Get advanced analytics and reports.</p><button onClick={()=>notify('Upgrade options coming right up!')}>Upgrade plan</button></div></div>
    </aside>
    <main>
      <header><div className="mobile-brand"><button onClick={()=>setSidebar(true)}><Menu/></button><b>campus<span>connect</span></b></div><div className="crumb"><span>Dashboard</span><ChevronRight size={14}/><strong>{active}</strong></div><div className="header-actions"><button className="icon-button" onClick={()=>notify('No new notifications')}><Bell size={19}/><i></i></button><button className="avatar" onClick={()=>notify('Profile menu')}><img src="/images/vishal-singh.jpeg" alt="Vishal Singh"/></button></div></header>
      <div className="content">
        <section className="page-heading"><div><p className="eyebrow">MONDAY, OCTOBER 23</p><h1>Good morning, Vishal <span>✦</span></h1><p>Here’s how your social presence is performing.</p></div><div className="heading-actions"><button className="date-button" onClick={()=>setRange(range === 'Last 7 days' ? 'Last 30 days' : 'Last 7 days')}><Clock3 size={16}/>{range}<ChevronDown size={14}/></button><button className="primary" onClick={()=>setCompose(true)}><Plus size={18}/>Create post</button></div></section>
        <section className="stats-grid">
          <Metric label="Total followers" value="28,492" change="12.5%" icon={<Users size={19}/>} color="purple" subtitle="vs. 25,318 last period"/>
          <Metric label="Total reach" value="186.4K" change="18.2%" icon={<Compass size={19}/>} color="blue" subtitle="vs. 157.8K last period"/>
          <Metric label="Engagement rate" value="5.84%" change="0.8%" icon={<Heart size={19}/>} color="coral" subtitle="vs. 5.04% last period"/>
          <Metric label="Content published" value="24" change="4 posts" icon={<Send size={19}/>} color="yellow" subtitle="vs. 20 last period"/>
        </section>
        <section className="chart-grid">
          <article className="card growth"><div className="card-head"><div><h2>Audience growth</h2><p>Follower growth across all platforms</p></div><button className="dots" onClick={()=>notify('Chart options')}><MoreHorizontal size={20}/></button></div><div className="growth-number"><strong>+3,174</strong><span>↗ 14.8%</span><small>new followers this week</small></div><div className="line-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend}><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7256e8" stopOpacity=".28"/><stop offset="100%" stopColor="#7256e8" stopOpacity="0"/></linearGradient></defs><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#8e8ca3', fontSize:11}}/><Tooltip contentStyle={{borderRadius:12,border:'1px solid #ebeaf1',fontSize:12}}/><Area type="monotone" dataKey="value" stroke="#7557e8" strokeWidth={3} fill="url(#fill)"/></AreaChart></ResponsiveContainer></div></article>
          <article className="card platforms"><div className="card-head"><div><h2>Platform performance</h2><p>Reach by social network</p></div><button className="dots" onClick={()=>notify('Platform report opened')}><MoreHorizontal size={20}/></button></div><div className="platform-list"><Platform icon={<Camera size={17}/>} name="Instagram" followers="12.8K followers" percent="8.4%" amount="74.2K" color="#e9507e" width="78"/><Platform icon={<MessageCircle size={17}/>} name="Twitter / X" followers="8.6K followers" percent="5.6%" amount="52.8K" color="#1d9bf0" width="56"/><Platform icon={<BriefcaseBusiness size={17}/>} name="LinkedIn" followers="7.1K followers" percent="12.1%" amount="39.4K" color="#0a78b5" width="42"/></div><button className="text-action" onClick={()=>setActive('Analytics')}>View detailed analytics <ChevronRight size={15}/></button></article>
        </section>
        <section className="lower-grid"><article className="card reach"><div className="card-head"><div><h2>Weekly reach</h2><p>Across all channels</p></div><strong>186.4K <span>↗ 18.2%</span></strong></div><div className="bar-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={reach}><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#9693a6',fontSize:11}}/><Bar dataKey="value" radius={[5,5,5,5]} fill="#9a87ee" /></BarChart></ResponsiveContainer></div></article><article className="card top-post"><div className="card-head"><div><h2>Top performing post</h2><p>Highest engagement this week</p></div><button className="dots"><MoreHorizontal size={20}/></button></div><div className="post"><img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=300&q=80" alt="office"/><div><div className="post-meta"><span className="ig"><Camera size={13}/> Instagram</span><small>Oct 19</small></div><h3>Small moments, big ideas. Where creativity comes alive. ✨</h3><div className="post-stats"><span><Heart size={14} fill="currentColor"/> 2,847</span><span>◌ 132 comments</span></div></div></div></article></section>
        <section className="card schedule-card"><div className="card-head"><div><h2>Upcoming content</h2><p>Your next scheduled posts</p></div><button className="text-action" onClick={()=>setActive('Schedule')}>View calendar <ChevronRight size={15}/></button></div><div className="schedule-list"><Schedule date="24" day="TUE" title="How we built our remote culture" time="9:00 AM" channel="linkedin"/><Schedule date="25" day="WED" title="Behind the scenes: Product shoot" time="12:30 PM" channel="instagram"/><Schedule date="27" day="FRI" title="Weekly industry roundup" time="10:00 AM" channel="twitter"/></div></section>
      </div>
    </main>
    {compose && <Compose onClose={()=>setCompose(false)} notify={notify}/>} {toast && <div className="toast"><Sparkles size={17}/>{toast}</div>}
  </div>
}
function Metric({label,value,change,icon,color,subtitle}){return <article className="card metric"><div className={'metric-icon '+color}>{icon}</div><div className="metric-label">{label}<button><MoreHorizontal size={17}/></button></div><div className="metric-value">{value}<span>↗ {change}</span></div><p>{subtitle}</p></article>}
function Platform({icon,name,followers,percent,amount,color,width}){return <div className="platform"><div className="platform-icon" style={{background:color}}>{icon}</div><div className="platform-info"><div><strong>{name}</strong><small>{followers}</small></div><div className="progress"><i style={{width:width+'%',background:color}}></i></div></div><div className="platform-numbers"><span>↗ {percent}</span><strong>{amount}</strong></div></div>}
function Schedule({date,day,title,time,channel}){return <div className="scheduled"><div className="date-box"><strong>{date}</strong><small>{day}</small></div><div className={'channel '+channel}>{channel === 'linkedin' ? <BriefcaseBusiness size={16}/> : channel === 'instagram' ? <Camera size={16}/> : <MessageCircle size={16}/>}</div><div className="schedule-copy"><strong>{title}</strong><span>{time} · {channel[0].toUpperCase()+channel.slice(1)}</span></div><button className="dots"><MoreHorizontal size={20}/></button></div>}
function Compose({onClose,notify}){const [text,setText]=useState(''); return <div className="modal-backdrop"><div className="compose"><button className="modal-close" onClick={onClose}><X size={20}/></button><span className="eyebrow">CREATE CONTENT</span><h2>Start a new post</h2><p>Write once, share wherever your audience is.</p><div className="channel-picks"><button className="selected"><Camera size={17}/>Instagram</button><button><MessageCircle size={17}/>Twitter / X</button><button><BriefcaseBusiness size={17}/>LinkedIn</button></div><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="What do you want to share?"/><div className="compose-footer"><span>{text.length}/280</span><div><button className="date-button" onClick={()=>notify('Schedule picker opened')}><Clock3 size={15}/>Schedule</button><button className="primary" onClick={()=>{onClose();notify('Post saved as a draft')}}>Save draft</button></div></div></div></div>}
createRoot(document.getElementById('root')).render(<App/>);
