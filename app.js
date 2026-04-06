/* ============================================================
   CUIDA PET — app.js
   React (via CDN + Babel) — todos os componentes e lógica
   ============================================================ */

const { useState, useContext, createContext } = React;

/* ============================================================
   CONTEXT — estado global da aplicação
   ============================================================ */
const AppCtx = createContext(null);

function AppProvider({ children }) {
  const [page, setPage]                   = useState('home');
  const [user, setUser]                   = useState(null);
  const [selectedCuidador, setSC]         = useState(null);
  const [toast, setToast]                 = useState(null);
  const [bookingData, setBD]              = useState({});

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function logout() {
    setUser(null);
    setPage('home');
    showToast('Até logo! 👋');
  }

  return (
    <AppCtx.Provider value={{
      page, setPage,
      user, setUser,
      selectedCuidador, setSC,
      toast, showToast,
      bookingData, setBD,
      logout
    }}>
      {children}
    </AppCtx.Provider>
  );
}

/* ============================================================
   DADOS ESTÁTICOS — cuidadores
   ============================================================ */
const CUIDADORES = [
  { id: 1, nome: 'Ana Silva',      local: 'São Paulo, SP',       emoji: '🧑‍🦱', rating: 4.9, avals: 127, tags: ['Cães', 'Gatos'],               preco: 80,  verified: true  },
  { id: 2, nome: 'Carlos Mendes',  local: 'São Paulo, SP',       emoji: '👨',   rating: 4.7, avals: 89,  tags: ['Cães', 'Passeios'],             preco: 65,  verified: true  },
  { id: 3, nome: 'Beatriz Lima',   local: 'Campinas, SP',        emoji: '👩',   rating: 4.8, avals: 203, tags: ['Gatos', 'Aves'],                preco: 90,  verified: false },
  { id: 4, nome: 'Diego Santos',   local: 'Rio de Janeiro, RJ',  emoji: '👨‍🦲', rating: 4.6, avals: 54,  tags: ['Cães grandes', 'Adestramento'], preco: 70,  verified: true  },
  { id: 5, nome: 'Fernanda Costa', local: 'Belo Horizonte, MG',  emoji: '👩‍🦰', rating: 5,   avals: 312, tags: ['Pets exóticos', 'Gatos'],       preco: 100, verified: true  },
  { id: 6, nome: 'Lucas Oliveira', local: 'Curitiba, PR',        emoji: '🧔',   rating: 4.5, avals: 38,  tags: ['Cães', 'Dog Walker'],           preco: 55,  verified: false },
];

const SERVICES = [
  { id: 'hospedagem', icon: '🏠', label: 'Hospedagem', desc: 'Seu pet fica na casa do cuidador'  },
  { id: 'passeio',    icon: '🦮', label: 'Passeio',    desc: 'Passeio diário de 30-60min'        },
  { id: 'creche',     icon: '🔑', label: 'Creche',     desc: 'Cuidado durante o dia'             },
  { id: 'visita',     icon: '🏡', label: 'Visita',     desc: 'Cuidador vai até sua casa'         },
];

const TIMES = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

/* ============================================================
   COMPONENTES REUTILIZÁVEIS
   ============================================================ */

/* Logo */
function Logo({ size = 22 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        background: '#f5a623', borderRadius: 8,
        width: 36, height: 36,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 20
      }}>
        🐾
      </div>
      <span style={{ fontSize: size, fontWeight: 900, color: '#1a1a2e' }}>
        <span style={{ color: '#f5a623' }}>Cuida</span> Pet
      </span>
    </div>
  );
}

/* Estrelas */
function Stars({ n }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{ opacity: i <= Math.floor(n) ? 1 : 0.3 }}>★</span>
      ))}
    </div>
  );
}

/* Toast */
function Toast() {
  const { toast } = useContext(AppCtx);
  if (!toast) return null;
  return <div className={`toast ${toast.type}`}>{toast.msg}</div>;
}

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const { page, setPage, user, logout } = useContext(AppCtx);
  if (!user) return null;

  const links = [
    { id: 'cuidadores', label: 'Cuidadores', icon: '🔍' },
    { id: 'agendar',    label: 'Agendar',    icon: '📅' },
    { id: 'chat',       label: 'Chat',       icon: '💬' },
    { id: 'avaliacoes', label: 'Avaliações', icon: '⭐' },
  ];

  return (
    <nav className="navbar">
      <button className="navbar-logo" onClick={() => setPage('cuidadores')}>
        <Logo size={18} />
      </button>

      <div className="navbar-links">
        {links.map(l => (
          <button
            key={l.id}
            className={`nav-link${page === l.id ? ' active' : ''}`}
            onClick={() => setPage(l.id)}
          >
            <span>{l.icon}</span>{l.label}
          </button>
        ))}
      </div>

      <button className="nav-logout" onClick={logout} title="Sair">🚪</button>
    </nav>
  );
}

/* ============================================================
   HOME PAGE
   ============================================================ */
function HomePage() {
  const { setPage } = useContext(AppCtx);

  const features = [
    { icon: '🔍', title: 'Encontre cuidadores',  desc: 'Profissionais verificados perto de você'    },
    { icon: '🔒', title: 'Pagamento seguro',      desc: 'Transações protegidas e garantidas'         },
    { icon: '⭐', title: 'Avaliações reais',      desc: 'Veja opiniões de outros tutores'            },
    { icon: '💬', title: 'Chat direto',           desc: 'Converse antes e durante o serviço'         },
  ];

  return (
    <div className="page" style={{ background: 'var(--cream)' }}>
      {/* Header simples com logo */}
      <div className="home-header">
        <Logo size={22} />
      </div>

      {/* Hero */}
      <section className="hero">
        <h1>O melhor cuidado para <span>seu pet</span></h1>
        <p>
          Conecte-se com cuidadores apaixonados e de confiança.<br />
          Hospedagem, passeios e muito mais!
        </p>
        <div className="hero-btns">
          <button className="btn btn-primary btn-lg" onClick={() => setPage('login')}>
            🐾 Encontrar cuidador
          </button>
          <button className="btn btn-outline btn-lg" onClick={() => setPage('cadastro')}>
            Criar conta
          </button>
        </div>
      </section>

      {/* Features */}
      <div className="features">
        {features.map(f => (
          <div className="feature-item" key={f.title}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="cta-section">
        <h2>Pronto para começar? 🐶</h2>
        <p>Cadastre-se gratuitamente e encontre o cuidador perfeito</p>
        <div className="cta-btns">
          <button className="btn btn-outline" onClick={() => setPage('login')}>Fazer login</button>
          <button className="btn btn-primary" onClick={() => setPage('cadastro')}>Cadastre-se grátis</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   LOGIN PAGE
   ============================================================ */
function LoginPage() {
  const { setPage, setUser, showToast } = useContext(AppCtx);
  const [email,    setEmail]   = useState('');
  const [senha,    setSenha]   = useState('');
  const [show,     setShow]    = useState(false);
  const [remember, setRemember]= useState(false);
  const [loading,  setLoading] = useState(false);

  function handleSubmit() {
    if (!email || !senha) {
      showToast('Preencha todos os campos', 'error');
      return;
    }
    setLoading(true);
    // Simulação de chamada à API
    setTimeout(() => {
      setUser({ name: 'João Silva', email, role: 'tutor' });
      showToast('Bem-vindo de volta! 🐾');
      setPage('cuidadores');
      setLoading(false);
    }, 1000);
  }

  return (
    <div className="auth-page">
      <div className="auth-logo">
        <div className="auth-logo-box"><Logo size={14} /></div>
      </div>

      <div className="auth-card">
        <h2 className="auth-title">Bem-vindo de volta!</h2>
        <p className="auth-sub">Entre na sua conta Cuida Pet</p>

        {/* E-mail */}
        <div className="input-group">
          <label className="input-label">E-mail</label>
          <div className="input-wrap">
            <span className="input-icon">✉️</span>
            <input
              className="input-field"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Senha */}
        <div className="input-group">
          <label className="input-label">Senha</label>
          <div className="input-wrap">
            <span className="input-icon">🔒</span>
            <input
              className="input-field"
              type={show ? 'text' : 'password'}
              placeholder="Mínimo 8 caracteres"
              value={senha}
              onChange={e => setSenha(e.target.value)}
            />
            <button className="input-eye" onClick={() => setShow(!show)}>
              {show ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        {/* Lembrar / Esqueceu */}
        <div className="remember-row">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
            />
            Lembrar-me
          </label>
          <a href="#" className="forgot-link">Esqueceu a senha?</a>
        </div>

        <button
          className="btn btn-primary btn-full"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>

        <div className="auth-footer">
          Não tem conta?{' '}
          <a href="#" onClick={e => { e.preventDefault(); setPage('cadastro'); }}>
            Cadastre-se
          </a>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CADASTRO PAGE
   ============================================================ */
function CadastroPage() {
  const { setPage, setUser, showToast } = useContext(AppCtx);
  const [form,    setForm]   = useState({ nome: '', email: '', tel: '', senha: '' });
  const [role,    setRole]   = useState('tutor');
  const [show,    setShow]   = useState(false);
  const [loading, setLoading]= useState(false);

  function updateField(key, value) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  function handleSubmit() {
    if (!form.nome || !form.email || !form.senha) {
      showToast('Preencha todos os campos obrigatórios', 'error');
      return;
    }
    setLoading(true);
    // Simulação de chamada à API
    setTimeout(() => {
      setUser({ name: form.nome, email: form.email, role });
      showToast('Conta criada com sucesso! 🎉');
      setPage('cuidadores');
      setLoading(false);
    }, 1000);
  }

  return (
    <div className="auth-page">
      <div className="auth-logo">
        <div className="auth-logo-box"><Logo size={14} /></div>
      </div>

      <div className="auth-card">
        <h2 className="auth-title">Crie sua conta</h2>
        <p className="auth-sub">Junte-se à comunidade Cuida Pet</p>

        {/* Nome */}
        <div className="input-group">
          <label className="input-label">Nome completo</label>
          <div className="input-wrap">
            <span className="input-icon">👤</span>
            <input
              className="input-field"
              placeholder="Seu nome"
              value={form.nome}
              onChange={e => updateField('nome', e.target.value)}
            />
          </div>
        </div>

        {/* E-mail */}
        <div className="input-group">
          <label className="input-label">E-mail</label>
          <div className="input-wrap">
            <span className="input-icon">✉️</span>
            <input
              className="input-field"
              type="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={e => updateField('email', e.target.value)}
            />
          </div>
        </div>

        {/* Telefone */}
        <div className="input-group">
          <label className="input-label">Telefone</label>
          <div className="input-wrap">
            <span className="input-icon">📱</span>
            <input
              className="input-field"
              placeholder="(11) 99999-9999"
              value={form.tel}
              onChange={e => updateField('tel', e.target.value)}
            />
          </div>
        </div>

        {/* Senha */}
        <div className="input-group">
          <label className="input-label">Senha</label>
          <div className="input-wrap">
            <span className="input-icon">🔒</span>
            <input
              className="input-field"
              type={show ? 'text' : 'password'}
              placeholder="Mínimo 8 caracteres"
              value={form.senha}
              onChange={e => updateField('senha', e.target.value)}
            />
            <button className="input-eye" onClick={() => setShow(!show)}>
              {show ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        {/* Tipo de usuário */}
        <div className="role-btns">
          <button
            className={`role-btn${role === 'tutor' ? ' active' : ''}`}
            onClick={() => setRole('tutor')}
          >
            🐶 Sou Tutor
          </button>
          <button
            className={`role-btn${role === 'cuidador' ? ' active' : ''}`}
            onClick={() => setRole('cuidador')}
          >
            🧑‍⚕️ Sou Cuidador
          </button>
        </div>

        <button
          className="btn btn-primary btn-full"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Criando conta...' : 'Criar conta'}
        </button>

        <div className="auth-footer">
          Já tem conta?{' '}
          <a href="#" onClick={e => { e.preventDefault(); setPage('login'); }}>
            Faça login
          </a>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CUIDADORES PAGE
   ============================================================ */
function CuidadoresPage() {
  const { setPage, setSC } = useContext(AppCtx);
  const [search, setSearch] = useState('');
  const [liked,  setLiked]  = useState({});

  const filtered = CUIDADORES.filter(c =>
    c.nome.toLowerCase().includes(search.toLowerCase()) ||
    c.local.toLowerCase().includes(search.toLowerCase())
  );

  function toggleLike(id) {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function goAgendar(cuidador) {
    setSC(cuidador);
    setPage('agendar');
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Encontre o cuidador ideal 🐾</h1>
        <p>Profissionais verificados e apaixonados por pets</p>
      </div>

      {/* Busca */}
      <div className="search-bar">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Buscar por nome ou cidade..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="filter-btn">⚙️ Filtros</button>
      </div>

      {/* Grid de cuidadores */}
      <div className="cuidadores-grid">
        {filtered.length === 0 && (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--gray)', padding: '40px 0' }}>
            Nenhum cuidador encontrado 😕
          </p>
        )}

        {filtered.map(c => (
          <div className="cuidador-card" key={c.id}>
            <div className="cuidador-header">
              <div className="cuidador-avatar">{c.emoji}</div>
              <div className="cuidador-info">
                <h3>
                  {c.nome}
                  {c.verified && (
                    <span className="badge badge-blue" style={{ fontSize: 10 }}>✓ Verificado</span>
                  )}
                </h3>
                <p>📍 {c.local}</p>
              </div>
              <button
                className={`heart-btn${liked[c.id] ? ' liked' : ''}`}
                onClick={() => toggleLike(c.id)}
              >
                {liked[c.id] ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="rating-row">
              <Stars n={c.rating} />
              <span>{c.rating}</span>
              <span className="rating-count">{c.avals} avaliações</span>
            </div>

            <div className="tags-row">
              {c.tags.map(t => <span className="tag" key={t}>{t}</span>)}
            </div>

            <div className="cuidador-footer">
              <div className="price">R${c.preco}<span>/dia</span></div>
              <button className="btn-agendar" onClick={() => goAgendar(c)}>Agendar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   AGENDAR PAGE
   ============================================================ */
function AgendarPage() {
  const { selectedCuidador, setPage, setBD, showToast } = useContext(AppCtx);
  const c = selectedCuidador || CUIDADORES[0];

  const [service, setService] = useState('');
  const [start,   setStart]   = useState('');
  const [end,     setEnd]     = useState('');
  const [time,    setTime]    = useState('');
  const [pet,     setPet]     = useState({ nome: '', raca: '', obs: '' });

  function updatePet(key, value) {
    setPet(prev => ({ ...prev, [key]: value }));
  }

  function handleSubmit() {
    if (!service || !start || !end) {
      showToast('Selecione o serviço e as datas', 'error');
      return;
    }
    setBD({ cuidador: c, service, start, end, time, pet });
    setPage('pagamento');
  }

  return (
    <div className="page">
      <div className="agendar-page">
        <h1 className="agendar-title">Agendar serviço 📅</h1>
        <p className="agendar-sub">Complete os dados para agendar com {c.nome}</p>

        {/* Card do cuidador selecionado */}
        <div className="cuidador-selected">
          <div className="cuidador-selected-left">
            <div className="cuidador-avatar">{c.emoji}</div>
            <div>
              <strong style={{ fontSize: 15 }}>{c.nome}</strong>
              <div style={{ fontSize: 13, color: 'var(--gray)' }}>📍 {c.local}</div>
            </div>
          </div>
          <div style={{ color: 'var(--amber)', fontWeight: 800, fontSize: 16 }}>
            R${c.preco}/dia
          </div>
        </div>

        {/* Tipo de serviço */}
        <div className="section-title">🐾 Tipo de serviço</div>
        <div className="service-grid">
          {SERVICES.map(s => (
            <div
              key={s.id}
              className={`service-card${service === s.id ? ' selected' : ''}`}
              onClick={() => setService(s.id)}
            >
              <h4>{s.icon} {s.label}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Datas */}
        <div className="date-row">
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Data início</label>
            <input
              className="input-field no-icon"
              type="date"
              value={start}
              onChange={e => setStart(e.target.value)}
            />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Data fim</label>
            <input
              className="input-field no-icon"
              type="date"
              value={end}
              onChange={e => setEnd(e.target.value)}
            />
          </div>
        </div>

        {/* Horário */}
        <div style={{ marginTop: 20 }}>
          <div className="section-title">🕐 Horário preferido</div>
          <div className="time-grid">
            {TIMES.map(t => (
              <button
                key={t}
                className={`time-btn${time === t ? ' selected' : ''}`}
                onClick={() => setTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Informações do pet */}
        <div className="section-title">🐶 Informações do pet</div>
        <div className="input-group">
          <input
            className="input-field no-icon"
            placeholder="Nome do pet"
            value={pet.nome}
            onChange={e => updatePet('nome', e.target.value)}
          />
        </div>
        <div className="input-group">
          <input
            className="input-field no-icon"
            placeholder="Raça e porte (ex: Golden Retriever, grande)"
            value={pet.raca}
            onChange={e => updatePet('raca', e.target.value)}
          />
        </div>
        <div className="input-group">
          <textarea
            className="textarea-field"
            placeholder="Observações especiais (medicações, alimentação, etc.)"
            value={pet.obs}
            onChange={e => updatePet('obs', e.target.value)}
          />
        </div>

        <button className="btn btn-primary btn-full btn-lg" onClick={handleSubmit}>
          Ir para pagamento →
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   PAGAMENTO PAGE
   ============================================================ */
function PagamentoPage() {
  const { bookingData, setPage, showToast } = useContext(AppCtx);
  const [payMethod, setPayMethod] = useState('cartao');
  const [card,      setCard]      = useState({ num: '', nome: '', val: '', cvv: '' });
  const [loading,   setLoading]   = useState(false);

  const bd      = bookingData || {};
  const c       = bd.cuidador || CUIDADORES[0];
  const dias    = bd.start && bd.end
    ? Math.max(1, Math.ceil((new Date(bd.end) - new Date(bd.start)) / 86400000))
    : 3;
  const total   = c.preco * dias;
  const svcLabel = bd.service
    ? bd.service.charAt(0).toUpperCase() + bd.service.slice(1)
    : 'Hospedagem';

  function updateCard(key, value) {
    setCard(prev => ({ ...prev, [key]: value }));
  }

  function formatCardNumber(value) {
    return value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  }

  function handleConfirm() {
    if (payMethod === 'cartao' && (!card.num || !card.nome)) {
      showToast('Preencha os dados do cartão', 'error');
      return;
    }
    setLoading(true);
    // Simulação de chamada à API de pagamento
    setTimeout(() => {
      setLoading(false);
      setPage('sucesso');
    }, 1500);
  }

  return (
    <div className="page">
      <div className="pagamento-page">
        <h1 className="agendar-title">Pagamento 💳</h1>
        <p className="agendar-sub">Finalize seu agendamento com segurança</p>

        {/* Resumo do pedido */}
        <div className="order-summary">
          <h3>Resumo do pedido</h3>
          <div className="order-row">
            <span className="label">Cuidador</span>
            <span className="value">{c.nome}</span>
          </div>
          <div className="order-row">
            <span className="label">Serviço</span>
            <span className="value">{svcLabel}</span>
          </div>
          <div className="order-row">
            <span className="label">Período</span>
            <span className="value">{dias} dias</span>
          </div>
          <div className="order-total">
            <span>Total</span>
            <span className="total-price">
              R${total.toFixed(2).replace('.', ',')}
            </span>
          </div>
        </div>

        {/* Forma de pagamento */}
        <div className="section-title">Forma de pagamento</div>
        <div className="payment-tabs">
          <button
            className={`pay-tab${payMethod === 'cartao' ? ' active' : ''}`}
            onClick={() => setPayMethod('cartao')}
          >
            <span className="pay-icon">💳</span> Cartão
          </button>
          <button
            className={`pay-tab${payMethod === 'pix' ? ' active' : ''}`}
            onClick={() => setPayMethod('pix')}
          >
            <span className="pay-icon">⚡</span> PIX
          </button>
        </div>

        {/* Formulário de cartão */}
        {payMethod === 'cartao' && (
          <div className="card-form">
            <div className="input-group">
              <label className="input-label">Número do cartão</label>
              <input
                className="input-field no-icon"
                placeholder="0000 0000 0000 0000"
                value={card.num}
                onChange={e => updateCard('num', formatCardNumber(e.target.value))}
                maxLength={19}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Nome no cartão</label>
              <input
                className="input-field no-icon"
                placeholder="NOME COMPLETO"
                value={card.nome}
                onChange={e => updateCard('nome', e.target.value.toUpperCase())}
              />
            </div>
            <div className="card-row">
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Validade</label>
                <input
                  className="input-field no-icon"
                  placeholder="MM/AA"
                  value={card.val}
                  onChange={e => updateCard('val', e.target.value)}
                  maxLength={5}
                />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">CVV</label>
                <input
                  className="input-field no-icon"
                  placeholder="123"
                  value={card.cvv}
                  onChange={e => updateCard('cvv', e.target.value.replace(/\D/g, ''))}
                  maxLength={4}
                />
              </div>
            </div>
          </div>
        )}

        {/* PIX */}
        {payMethod === 'pix' && (
          <div className="pix-box">
            <div className="pix-qr">📷</div>
            <p style={{ fontSize: 14, color: 'var(--gray)', marginBottom: 8 }}>
              Escaneie o QR Code ou copie a chave PIX
            </p>
            <div className="pix-key">cuida.pet@pagamentos.com.br</div>
            <p style={{ fontSize: 12, color: 'var(--gray-light)', marginTop: 12 }}>
              Valor: R${total.toFixed(2).replace('.', ',')} • Expira em 15 min
            </p>
          </div>
        )}

        <div className="secure-note">🔐 Pagamento seguro e criptografado</div>

        <button
          className="btn btn-primary btn-full btn-lg"
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading ? 'Processando...' : '✓ Confirmar pagamento'}
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   SUCESSO PAGE
   ============================================================ */
function SucessoPage() {
  const { setPage } = useContext(AppCtx);
  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">🎉</div>
        <h2>Agendamento confirmado!</h2>
        <p>
          Seu pet está em boas mãos.<br />
          Em breve o cuidador entrará em contato.
        </p>
        <button className="btn btn-primary btn-full" onClick={() => setPage('cuidadores')}>
          Voltar para início
        </button>
        <button
          className="btn btn-outline btn-full"
          style={{ marginTop: 10 }}
          onClick={() => setPage('chat')}
        >
          💬 Conversar com o cuidador
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   CHAT PAGE
   ============================================================ */
function ChatPage() {
  const [input, setInput] = useState('');
  const [msgs,  setMsgs]  = useState([
    { from: 'cuidador', text: 'Olá! Sou a Ana Silva. Terei o maior prazer em cuidar do seu pet! 🐾' },
    { from: 'user',     text: 'Oi Ana! Tenho um Golden Retriever de 3 anos.'                        },
    { from: 'cuidador', text: 'Que fofinho! 😍 Tenho experiência com cachorros grandes, pode ficar tranquilo.' },
  ]);

  const autoReplies = [
    'Pode deixar, cuidarei muito bem! 🐶',
    'Entendido! Qualquer dúvida é só perguntar 🙂',
    'Ótimo! Vou me preparar para recebê-lo 🏠',
    'Com certeza! Ele vai adorar ficar aqui 🐾',
  ];

  function sendMessage() {
    if (!input.trim()) return;
    setMsgs(prev => [...prev, { from: 'user', text: input }]);
    setInput('');
    setTimeout(() => {
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      setMsgs(prev => [...prev, { from: 'cuidador', text: reply }]);
    }, 800);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') sendMessage();
  }

  return (
    <div className="page chat-page">
      <div className="page-header" style={{ paddingBottom: 12 }}>
        <h1>💬 Chat</h1>
        <p>Converse com seu cuidador</p>
      </div>

      <div className="chat-inner">
        <div className="chat-messages">
          {msgs.map((m, i) => (
            <div
              key={i}
              style={{ display: 'flex', justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start' }}
            >
              <div className={`chat-bubble ${m.from}`}>{m.text}</div>
            </div>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            className="input-field no-icon"
            style={{ flex: 1 }}
            placeholder="Digite uma mensagem..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn btn-primary" style={{ padding: '12px 20px' }} onClick={sendMessage}>
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   AVALIAÇÕES PAGE
   ============================================================ */
function AvaliacoesPage() {
  const reviews = [
    { nome: 'Maria L.',  pet: 'Bichon Frisé',   nota: 5, emoji: '👩‍🦳', texto: 'Ana cuidou muito bem da Nina! Voltou feliz, saudável e com saudades da casa dela. Super recomendo!' },
    { nome: 'Pedro R.',  pet: 'Labrador',        nota: 5, emoji: '👨',   texto: 'Ótimo cuidador, muito atencioso e carinhoso. Meu cachorro adorou. Já agendei novamente!'            },
    { nome: 'Carla M.',  pet: 'Gato Persa',      nota: 4, emoji: '👩',   texto: 'Minha gata adorou a Beatriz. Ela tem muito jeito com gatos. Já marquei de novo!'                    },
    { nome: 'Rafael S.', pet: 'Golden Retriever', nota: 5, emoji: '👨‍🦱', texto: 'Serviço impecável! O Caramelo voltou feliz e bem cuidado. Com certeza voltarei a contratar.'       },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>⭐ Avaliações</h1>
        <p>Opiniões reais de tutores da comunidade</p>
      </div>

      <div className="avaliacoes-list">
        {reviews.map((r, i) => (
          <div className="card" key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div className="review-avatar">{r.emoji}</div>
              <div style={{ flex: 1 }}>
                <strong style={{ fontSize: 15 }}>{r.nome}</strong>
                <div style={{ fontSize: 13, color: 'var(--gray)' }}>Pet: {r.pet}</div>
              </div>
              <Stars n={r.nota} />
            </div>
            <p style={{ fontSize: 14, color: 'var(--gray)', lineHeight: 1.6 }}>{r.texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   ROUTER — decide qual página renderizar
   ============================================================ */
function Router() {
  const { page, user } = useContext(AppCtx);

  // Páginas públicas (sem autenticação)
  if (!user) {
    if (page === 'login')    return <LoginPage />;
    if (page === 'cadastro') return <CadastroPage />;
    return <HomePage />;
  }

  // Páginas privadas (com autenticação)
  const pageMap = {
    cuidadores: <CuidadoresPage />,
    agendar:    <AgendarPage />,
    pagamento:  <PagamentoPage />,
    sucesso:    <SucessoPage />,
    chat:       <ChatPage />,
    avaliacoes: <AvaliacoesPage />,
  };

  return pageMap[page] || <CuidadoresPage />;
}

/* ============================================================
   APP — componente raiz
   ============================================================ */
function App() {
  return (
    <AppProvider>
      <Navbar />
      <Router />
      <Toast />
    </AppProvider>
  );
}

/* ── Monta o app no DOM ── */
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
