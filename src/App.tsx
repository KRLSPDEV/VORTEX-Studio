import { useMemo, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Activity, Box, Braces, ChevronDown, ChevronRight, CircleHelp, Cloud, Code2, Command, FileCode2, Folder, Gamepad2, Grid2X2, Layers3, Menu, MessageSquare, MoreHorizontal, Play, Plus, Search, Settings2, Smartphone, Sparkles, Terminal, WandSparkles, X } from 'lucide-react';

const starterCode = `-- Welcome to VORTEX Studio
-- Your Roblox development workspace.

local Players = game:GetService("Players")

local function greetPlayer(player)
    print("Welcome to the experience, " .. player.Name .. "!")
end

Players.PlayerAdded:Connect(greetPlayer)
`;

type Tab = 'Workspace' | 'Script Editor' | 'AI Assistant' | 'Toolbox' | 'Settings';

export default function App() {
  const [active, setActive] = useState<Tab>('Workspace');
  const [code, setCode] = useState(starterCode);
  const [output, setOutput] = useState('VORTEX Studio initialized.\nReady for your next idea.');
  const [mobileNav, setMobileNav] = useState(false);
  const [running, setRunning] = useState(false);
  const [projectName, setProjectName] = useState('My Experience');
  const [chat, setChat] = useState('');
  const [messages, setMessages] = useState<string[]>(['Welcome to VORTEX AI. Ask me to explain, draft, or debug Luau code.']);

  const lines = useMemo(() => code.split('\n').length, [code]);
  const navItems: {name: Tab; icon: typeof Grid2X2}[] = [
    {name:'Workspace',icon:Grid2X2},{name:'Script Editor',icon:Code2},{name:'AI Assistant',icon:Sparkles},{name:'Toolbox',icon:Box},{name:'Settings',icon:Settings2},
  ];
  const runPreview = () => {
    setRunning(true);
    setOutput('▶ Preview session started.\n\nThis prototype editor does not execute Roblox experiences yet. Connect a supported Roblox workflow to test in-engine.');
    window.setTimeout(() => setRunning(false), 650);
  };
  const sendMessage = () => {
    if (!chat.trim()) return;
    setMessages(m => [...m, chat.trim()]);
    setChat('');
  };

  return <div className="app-shell">
    <header className="topbar">
      <button className="icon-btn mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle navigation"><Menu size={19}/></button>
      <div className="brand-mark"><div className="brand-symbol"><Activity size={19}/></div><span>VORTEX<span className="brand-light"> STUDIO</span></span><span className="version">EARLY ACCESS</span></div>
      <div className="top-project"><Folder size={15}/><span>{projectName}</span><ChevronDown size={14}/></div>
      <div className="top-actions"><span className="save-state"><span className="green-dot"/> All changes saved</span><button className="icon-btn" aria-label="Help"><CircleHelp size={18}/></button><button className="avatar">K</button></div>
    </header>

    <div className="main-layout">
      <aside className={`sidebar ${mobileNav?'sidebar-open':''}`}>
        <div className="side-label">DEVELOP</div>
        {navItems.map(item => <button key={item.name} className={`nav-item ${active===item.name?'active':''}`} onClick={() => {setActive(item.name);setMobileNav(false)}}><item.icon size={17}/><span>{item.name}</span>{item.name==='AI Assistant'&&<span className="new-pill">NEW</span>}</button>)}
        <div className="side-divider"/>
        <div className="side-label project-label">PROJECT</div>
        <button className="tree-item"><ChevronDown size={14}/><Folder size={16} className="folder-icon"/><span>My Experience</span><MoreHorizontal size={16} className="tree-more"/></button>
        <button className="tree-item nested"><FileCode2 size={15}/><span>ServerScript</span></button>
        <button className="tree-item nested"><FileCode2 size={15}/><span>LocalScript</span></button>
        <button className="tree-item nested"><Folder size={15}/><span>ReplicatedStorage</span></button>
        <button className="tree-item nested"><Folder size={15}/><span>Workspace</span></button>
        <button className="add-object"><Plus size={14}/> Add object</button>
        <div className="sidebar-bottom"><div className="cloud-card"><div className="cloud-icon"><Cloud size={17}/></div><div><b>Cloud sync</b><span>Connect your workspace</span></div><ChevronRight size={15}/></div><div className="profile-row"><div className="profile-avatar">K</div><div><b>KRLSPDEV</b><span>Personal workspace</span></div><MoreHorizontal size={17}/></div></div>
      </aside>

      <main className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR CREATIVE WORKSPACE</div><h1>{active==='Workspace'?'Good to see you again.':active}</h1><p className="subheading">{active==='Workspace'?'Everything you need to bring your next experience to life.':active==='Script Editor'?'Write and organize your Luau scripts.':active==='AI Assistant'?'Your coding companion for ideas, explanations, and debugging.':active==='Toolbox'?'A home for your reusable assets and resources.':'Make VORTEX Studio work the way you do.'}</p></div><button className="primary-btn" onClick={runPreview}><Play size={15} fill="currentColor"/>{running?'Starting…':'Run preview'}</button></div>

        {active==='Workspace' && <>
          <section className="stats-grid"><div className="stat-card"><div className="stat-top"><span>PROJECT FILES</span><FileCode2 size={16}/></div><strong>04</strong><small>Across your workspace</small></div><div className="stat-card"><div className="stat-top"><span>SCRIPT LINES</span><Braces size={16}/></div><strong>{String(lines).padStart(2,'0')}</strong><small>In current script</small></div><div className="stat-card"><div className="stat-top"><span>WORKSPACE</span><Layers3 size={16}/></div><strong>Ready</strong><small><span className="green-dot"/> No pending changes</small></div></section>
          <section className="section-heading"><div><h2>Continue creating</h2><p>Pick up where you left off.</p></div><button className="text-btn" onClick={()=>setActive('Script Editor')}>Open editor <ChevronRight size={15}/></button></section>
          <div className="editor-card"><div className="editor-card-head"><div className="file-title"><div className="lua-icon">Lu</div><div><b>ServerScript</b><span>ServerScriptService / ServerScript</span></div></div><span className="file-badge">LUAU</span></div><div className="mini-editor"><Editor height="220px" language="lua" theme="vs-dark" value={code} onChange={v=>setCode(v||'')} options={{readOnly:false,minimap:{enabled:false},fontSize:13,scrollBeyondLastLine:false,wordWrap:'on',lineNumbers:'on',glyphMargin:false,folding:false,overviewRulerLanes:0,hideCursorInOverviewRuler:true,automaticLayout:true,padding:{top:14,bottom:14},lineDecorationsWidth:10}}/></div><div className="editor-card-foot"><span><span className="green-dot"/> Saved just now</span><button className="text-btn" onClick={()=>setActive('Script Editor')}>Edit script <ChevronRight size={14}/></button></div></div>
          <section className="section-heading quick-heading"><div><h2>Quick actions</h2><p>Jump straight into your workflow.</p></div></section>
          <div className="quick-grid"><button onClick={()=>setActive('Script Editor')}><div className="quick-icon purple"><Code2 size={19}/></div><b>New script</b><span>Start writing Luau</span><Plus size={16} className="quick-plus"/></button><button onClick={()=>setActive('AI Assistant')}><div className="quick-icon blue"><WandSparkles size={19}/></div><b>Ask VORTEX AI</b><span>Get help with code</span><Plus size={16} className="quick-plus"/></button><button onClick={()=>setActive('Toolbox')}><div className="quick-icon orange"><Box size={19}/></div><b>Browse toolbox</b><span>Explore your assets</span><Plus size={16} className="quick-plus"/></button></div>
        </>}

        {active==='Script Editor' && <div className="full-editor panel"><div className="panel-toolbar"><div className="file-title"><div className="lua-icon">Lu</div><div><b>ServerScript</b><span>ServerScriptService</span></div></div><div className="toolbar-actions"><span className="file-badge">LUAU</span><button className="small-btn" onClick={()=>setCode(starterCode)}>Reset</button><button className="primary-btn compact" onClick={runPreview}><Play size={14}/> Run</button></div></div><Editor height="min(60vh,620px)" language="lua" theme="vs-dark" value={code} onChange={v=>setCode(v||'')} options={{minimap:{enabled:false},fontSize:14,scrollBeyondLastLine:false,wordWrap:'on',automaticLayout:true,padding:{top:18},lineNumbers:'on'}}/><div className="editor-status"><span>Ln {lines}, Col 1</span><span>Luau</span><span>UTF-8</span></div><div className="output-panel"><div className="output-title"><Terminal size={15}/> OUTPUT <button onClick={()=>setOutput('')}><X size={14}/></button></div><pre>{output}</pre></div></div>}

        {active==='AI Assistant' && <div className="panel ai-panel"><div className="ai-intro"><div className="ai-orb"><Sparkles size={24}/></div><h2>Build faster with VORTEX AI</h2><p>Ask questions about Luau, get code suggestions, or work through an error.</p><span className="coming-label">UI PREVIEW · AI BACKEND NOT CONNECTED</span></div><div className="chat-messages">{messages.map((m,i)=><div className={i===0?'assistant-message':'user-message'} key={i}>{i===0&&<Sparkles size={14}/>}<span>{m}</span></div>)}</div><div className="chat-input"><input value={chat} onChange={e=>setChat(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendMessage()} placeholder="Ask anything about your script…"/><button onClick={sendMessage} disabled={!chat.trim()}><Play size={15} fill="currentColor"/></button></div></div>}

        {active==='Toolbox' && <div className="panel placeholder-panel"><div className="placeholder-icon"><Box size={25}/></div><h2>Your toolbox starts here</h2><p>Asset browsing and importing will be added in a future milestone.</p><button className="secondary-btn"><Plus size={15}/> Create asset collection</button></div>}
        {active==='Settings' && <div className="panel settings-panel"><h2>Studio settings</h2><label>Project name<input value={projectName} onChange={e=>setProjectName(e.target.value)}/></label><div className="setting-row"><div><b>Editor platform</b><span>Shared web and Android interface</span></div><Smartphone size={18}/></div><div className="setting-row"><div><b>Appearance</b><span>Dark · Vortex violet</span></div><div className="theme-dot"/></div></div>}
        <footer className="footer"><span>VORTEX STUDIO <span className="footer-sep">/</span> BUILD 0.1.0</span><span><span className="green-dot"/> SYSTEM OPERATIONAL</span></footer>
      </main>
    </div>
  </div>;
}