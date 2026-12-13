import { useRef, useState } from "react";
import {
  Aperture, ArrowDownToLine, ArrowLeft, ArrowRight, AudioLines, BadgeCheck,
  Bell, Check, ChevronDown, ChevronRight, CircleHelp, Clapperboard, Clock3,
  Command, Film, FolderOpen, Gauge, Grid2X2, Image, Layers3, ListVideo,
  Maximize2, Mic2, MoreHorizontal, Music2, Play, Plus, Scissors, Search,
  Settings2, Sparkles, Upload, WandSparkles, Waves, Zap
} from "lucide-react";

type View = "home" | "autopilot" | "editor";

const projects = [
  { name: "Untitled project", meta: "Criado agora", color: "violet", icon: Film },
  { name: "Summer campaign", meta: "Editado ontem", color: "blue", icon: Clapperboard },
  { name: "Product reel", meta: "Editado há 3 dias", color: "orange", icon: Image },
];

function App() {
  const [view, setView] = useState<View>("home");
  const [projectName, setProjectName] = useState("Meu primeiro projeto");
  const [goal, setGoal] = useState("Reels / Shorts");
  const [style, setStyle] = useState("Dinâmico");
  const [files, setFiles] = useState<File[]>([]);
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    setFiles(current => [...current, ...Array.from(incoming)]);
    setNotice(`${incoming.length} arquivo(s) adicionado(s) à sessão.`);
  };

  const startProject = () => {
    setProjectName("Meu primeiro projeto");
    setView("editor");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setView("home")} aria-label="AUREX início">
          <span className="brand-mark">A</span><span className="brand-name">AUREX</span><span className="brand-beta">BETA</span>
        </button>
        <div className="workspace-label">WORKSPACE <ChevronDown size={13}/></div>
        <div className="side-group">
          <button className={`nav-item ${view === "home" ? "active" : ""}`} onClick={() => setView("home")}><Grid2X2/><span>Visão geral</span></button>
          <button className={`nav-item ${view === "autopilot" ? "active" : ""}`} onClick={() => setView("autopilot")}><Sparkles/><span>AI Autopilot</span><span className="nav-pill">AI</span></button>
          <button className={`nav-item ${view === "editor" ? "active" : ""}`} onClick={() => setView("editor")}><Film/><span>Editor Studio</span></button>
        </div>
        <div className="side-divider"/>
        <div className="workspace-label">BIBLIOTECA</div>
        <div className="side-group">
          <button className="nav-item" onClick={() => setNotice("A biblioteca estará disponível em uma próxima versão.")}><FolderOpen/><span>Meus projetos</span></button>
          <button className="nav-item" onClick={() => setNotice("A biblioteca de mídia estará disponível em uma próxima versão.")}><Image/><span>Biblioteca de mídia</span></button>
          <button className="nav-item" onClick={() => setNotice("Modelos estarão disponíveis em uma próxima versão.")}><Layers3/><span>Modelos</span></button>
        </div>
        <div className="sidebar-spacer"/>
        <div className="upgrade-card">
          <div className="upgrade-icon"><Zap size={16}/></div>
          <strong>Seu estúdio, sem limites.</strong>
          <p>Um novo jeito de criar vídeos começa aqui.</p>
          <button onClick={() => setView("autopilot")}>Conhecer Autopilot <ArrowRight size={14}/></button>
        </div>
        <button className="nav-item muted" onClick={() => setNotice("Configurações serão adicionadas em breve.")}><Settings2/><span>Configurações</span></button>
        <div className="profile-row"><div className="avatar">A</div><div><strong>AUREX Studio</strong><small>Workspace pessoal</small></div><MoreHorizontal size={18}/></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14}/><strong>{view === "home" ? "Visão geral" : view === "autopilot" ? "AI Autopilot" : "Editor Studio"}</strong></div>
          <div className="top-actions"><button className="icon-button" title="Ajuda" onClick={() => setNotice("Central de ajuda em construção.")}><CircleHelp/></button><button className="icon-button" title="Notificações" onClick={() => setNotice("Você está em dia.")}><Bell/></button><div className="top-avatar">A</div></div>
        </header>

        {view === "home" && <section className="page home-page">
          <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> AUREX STUDIO <span className="eyebrow-sep">/</span> VERSÃO 0.1.0</div><h1>Seu próximo vídeo começa <span className="gradient-text">aqui.</span></h1><p className="subtitle">Crie com liberdade. Deixe o trabalho pesado com a inteligência do AUREX.</p></div><button className="secondary-button" onClick={() => setNotice("Todos os projetos serão exibidos nesta área.")}><Clock3 size={16}/> Histórico</button></div>
          <div className="hero-card">
            <div className="hero-content"><div className="hero-tag"><Sparkles size={13}/> AUREX INTELLIGENCE</div><h2>Da ideia ao vídeo.<br/><span>Deixe a IA assumir.</span></h2><p>Seu copiloto criativo analisa seus arquivos, encontra os melhores momentos e constrói uma edição para você.</p><button className="primary-button" onClick={() => setView("autopilot")}><WandSparkles size={17}/> Experimentar AI Autopilot <ArrowRight size={16}/></button><div className="hero-foot"><span><Check size={13}/> Fluxo guiado</span><span><Check size={13}/> Controle criativo</span><span><Check size={13}/> Você no comando</span></div></div>
            <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="core-glow"/><div className="ai-core"><Sparkles size={37}/></div><div className="float-chip chip-top"><AudioLines size={15}/> Áudio inteligente</div><div className="float-chip chip-bottom"><Scissors size={15}/> Cortes precisos</div><div className="visual-caption">AI CREATIVE ENGINE <span>● ONLINE</span></div></div>
          </div>
          <div className="section-heading"><div><h3>Comece a criar</h3><p>Escolha como deseja trabalhar.</p></div></div>
          <div className="create-grid">
            <button className="create-card featured-create" onClick={() => setView("autopilot")}><div className="create-icon purple"><WandSparkles/></div><div><strong>Editar com Autopilot</strong><p>Transforme arquivos brutos em uma edição com IA.</p></div><ArrowUpRightIcon/></button>
            <button className="create-card" onClick={startProject}><div className="create-icon blue"><Film/></div><div><strong>Projeto em branco</strong><p>Comece do zero com controle total da edição.</p></div><ArrowUpRightIcon/></button>
            <button className="create-card" onClick={() => fileRef.current?.click()}><div className="create-icon green"><Upload/></div><div><strong>Importar mídia</strong><p>Adicione vídeos, imagens e arquivos de áudio.</p></div><ArrowUpRightIcon/></button>
          </div>
          <div className="section-heading projects-heading"><div><h3>Projetos recentes</h3><p>Continue de onde você parou.</p></div><button className="text-button" onClick={() => setNotice("Sua lista completa de projetos aparecerá aqui.")}>Ver todos <ArrowRight size={14}/></button></div>
          <div className="project-list">{projects.map((project, index) => <button className="project-row" key={project.name} onClick={() => { setProjectName(project.name); setView("editor"); }}><div className={`project-thumb ${project.color}`}><project.icon size={21}/></div><div className="project-info"><strong>{project.name}</strong><small>{project.meta}</small></div><span className="project-type">{index === 0 ? "RASCUNHO" : "PROJETO"}</span><MoreHorizontal size={18}/></button>)}</div>
        </section>}

        {view === "autopilot" && <section className="page autopilot-page">
          <div className="eyebrow"><span className="live-dot"/> AUREX INTELLIGENCE</div><h1>AI <span className="gradient-text">Autopilot</span></h1><p className="subtitle">Você traz a ideia. A inteligência do AUREX constrói o primeiro corte.</p>
          <div className="autopilot-layout">
            <div className="autopilot-main panel">
              <div className="panel-title"><div><span className="step-number">01</span><strong>Adicione seus arquivos</strong></div><span className="optional-label">VÍDEOS, ÁUDIOS E IMAGENS</span></div>
              <button className="dropzone" onClick={() => fileRef.current?.click()}><div className="upload-orb"><Upload size={22}/></div><strong>Solte seus arquivos aqui</strong><span>ou <em>procure no computador</em></span><small>MP4, MOV, WEBM, MP3, WAV, JPG e PNG</small></button>
              {files.length > 0 && <div className="file-list">{files.map((file,i)=><div className="file-row" key={file.name+i}><Film size={16}/><span>{file.name}</span><small>{(file.size/1024/1024).toFixed(1)} MB</small></div>)}</div>}
              <div className="panel-title second-step"><div><span className="step-number">02</span><strong>Defina o resultado</strong></div></div>
              <label className="field-label">FORMATO DO VÍDEO</label><div className="choice-grid">{["Reels / Shorts","YouTube","TikTok","Personalizado"].map(item=><button key={item} className={`choice-button ${goal===item?"selected":""}`} onClick={()=>setGoal(item)}>{item}</button>)}</div>
              <label className="field-label style-label">ESTILO DE EDIÇÃO</label><div className="style-grid">{[{name:"Dinâmico",desc:"Cortes rápidos e ritmo intenso",icon:Waves},{name:"Cinematográfico",desc:"Ritmo visual e atmosfera",icon:Aperture},{name:"Minimalista",desc:"Limpo, direto e elegante",icon:Grid2X2}].map(item=><button key={item.name} className={`style-option ${style===item.name?"selected":""}`} onClick={()=>setStyle(item.name)}><item.icon size={19}/><span><strong>{item.name}</strong><small>{item.desc}</small></span>{style===item.name&&<Check size={16}/>}</button>)}</div>
              <div className="autopilot-footer"><span><BadgeCheck size={15}/> Você poderá ajustar tudo depois.</span><button className="primary-button" onClick={()=>setNotice(files.length ? "Configuração salva. O mecanismo de edição por IA será conectado em uma próxima etapa." : "Adicione pelo menos um arquivo para preparar sua edição.")}>Preparar minha edição <ArrowRight size={16}/></button></div>
            </div>
            <aside className="autopilot-side"><div className="side-ai-art"><div className="ai-ring"/><div className="ai-ring ring-two"/><div className="ai-art-core"><Sparkles size={29}/></div></div><h3>Seu editor criativo.</h3><p>O Autopilot foi pensado para transformar tarefas demoradas em um fluxo criativo simples.</p><div className="feature-line"><Scissors/><span><strong>Seleção inteligente</strong><small>Encontre os melhores trechos.</small></span></div><div className="feature-line"><Music2/><span><strong>Ritmo e áudio</strong><small>Construa uma edição coesa.</small></span></div><div className="feature-line"><WandSparkles/><span><strong>Estilo consistente</strong><small>Uma primeira versão para refinar.</small></span></div><div className="disclaimer">PREVIEW DE EXPERIÊNCIA <span>•</span> MOTOR DE IA EM DESENVOLVIMENTO</div></aside>
          </div>
        </section>}

        {view === "editor" && <section className="page editor-page">
          <div className="editor-heading"><div><div className="eyebrow">AUREX STUDIO <span className="eyebrow-sep">/</span> EDITOR</div><h2>{projectName}</h2></div><div className="editor-actions"><button className="secondary-button" onClick={()=>setNotice("Salvamento automático será implementado junto ao formato de projeto.")}>Salvar rascunho</button><button className="primary-button small-primary" onClick={()=>setNotice("A exportação será implementada após o motor de renderização.")}><ArrowDownToLine size={15}/> Exportar</button></div></div>
          <div className="editor-workspace"><div className="media-panel"><div className="mini-panel-head">MÍDIA <Plus size={15}/></div><button className="media-import" onClick={()=>fileRef.current?.click()}><Upload size={18}/><span>Importar mídia</span></button>{files.map((file,i)=><div className="media-asset" key={file.name+i}><Film size={15}/>{file.name}</div>)}</div><div className="preview-panel"><div className="mini-panel-head">MONITOR DE PROGRAMA <Maximize2 size={14}/></div><div className="preview-canvas"><div className="preview-placeholder"><div className="preview-play"><Play size={24} fill="currentColor"/></div><strong>Seu vídeo aparecerá aqui</strong><span>Importe arquivos para começar a editar</span></div></div><div className="preview-controls"><span>00:00:00:00</span><div><button><ArrowLeft size={14}/></button><button className="play-control"><Play size={14} fill="currentColor"/></button><button><ArrowRight size={14}/></button></div><span>00:00:00:00</span></div></div><div className="properties-panel"><div className="mini-panel-head">PROPRIEDADES</div><div className="properties-empty"><Settings2 size={22}/><span>Selecione um clipe<br/>para ver as propriedades.</span></div></div><div className="timeline-panel"><div className="timeline-toolbar"><strong><ListVideo size={15}/> TIMELINE</strong><span>00:00:00:00</span><div><button><Command size={13}/></button><button><Plus size={14}/></button><button><MoreHorizontal size={15}/></button></div></div><div className="timeline-ruler"><span>00:00</span><span>00:05</span><span>00:10</span><span>00:15</span><span>00:20</span><span>00:25</span></div><div className="track"><span className="track-label">V1</span><div className="track-content">{files.length>0?<div className="timeline-clip">{files[0].name}</div>:<div className="track-hint">Arraste seus arquivos para a timeline</div>}</div></div><div className="track"><span className="track-label">A1</span><div className="track-content"><div className="track-hint">Faixa de áudio</div></div></div></div></div>
        </section>}
      </main>
      <input ref={fileRef} type="file" multiple accept="video/*,audio/*,image/*" hidden onChange={event=>addFiles(event.target.files)}/>
      {notice && <div className="toast" role="status"><Check size={16}/>{notice}<button onClick={()=>setNotice("")}>Fechar</button></div>}
    </div>
  );
}

function ArrowUpRightIcon() {
  return <span className="card-arrow"><ArrowRight size={17}/></span>;
}

export default App;
