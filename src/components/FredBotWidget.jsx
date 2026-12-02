import React, { useState, useRef, useEffect, useCallback } from 'react';
import FredBotSvg, { playFredBotSound } from './FredBotSvg';

const WHATSAPP_URL = 'https://wa.me/5531997661377';

const WELCOME_MSG = {
  id: 'welcome',
  sender: 'bot',
  text: 'Olá! Eu sou o FRED-BOT 🤖, assistente de IA da FREDTECH e do portfólio de Frederico Goulart Abreu. Como posso ajudar você hoje?',
};

const QUICK_CHIPS = [
  { label: '🚀 Produtos FGA', prompt: 'Quais são os produtos da FREDTECH / FGA Holding?', windowId: 'produtos' },
  { label: '🏢 FGA Holdings', prompt: 'Me fale sobre as 4 empresas da FGA Holdings', windowId: 'holding' },
  { label: '💼 Experiência', prompt: 'Qual a experiência profissional do Frederico?', windowId: 'experiencia' },
  { label: '🎓 Formação', prompt: 'Qual a formação acadêmica e certificações?', windowId: 'formacao' },
  { label: '📄 Currículo PDF', prompt: 'Quero baixar o currículo em PDF', action: 'print' },
  { label: '📞 Contato', prompt: 'Como entrar em contato com o Frederico?', windowId: 'contato' },
];

const MODELS = [
  { id: 'fredbot-pro', label: 'FRED-BOT IA · Portfólio' },
  { id: 'fredbot-fast', label: 'FRED-BOT Rápido' },
];

function classifyQuery(query) {
  const q = query.toLowerCase();
  if (q.includes('produto') || q.includes('github') || q.includes('repo') || q.includes('scholarium') || q.includes('oraculum') || q.includes('pdflex') || q.includes('conversio') || q.includes('hubtrack') || q.includes('crm') || q.includes('pizzaria') || q.includes('footsim') || q.includes('rpg')) {
    return 'produtos';
  }
  if (q.includes('holding') || q.includes('nexus') || q.includes('vertex') || q.includes('empresa') || q.includes('projeto') || q.includes('sistema')) {
    return 'holding';
  }
  if (q.includes('curriculo') || q.includes('currículo') || q.includes('pdf') || q.includes('baixar') || q.includes('cv')) {
    return 'curriculo';
  }
  if (q.includes('contato') || q.includes('whats') || q.includes('email') || q.includes('e-mail') || q.includes('telefone') || q.includes('falar') || q.includes('linkedin')) {
    return 'contato';
  }
  if (q.includes('experi') || q.includes('fiemg') || q.includes('aec') || q.includes('trabalh')) {
    return 'experiencia';
  }
  if (q.includes('forma') || q.includes('faculdade') || q.includes('senac') || q.includes('unopar') || q.includes('curso') || q.includes('estudo')) {
    return 'formacao';
  }
  if (q.includes('habilidade') || q.includes('compet') || q.includes('idioma') || q.includes('ingl')) {
    return 'habilidades';
  }
  if (q.includes('pcd') || q.includes('laudo') || q.includes('cid') || q.includes('perfil') || q.includes('sobre') || q.includes('quem')) {
    return 'perfil';
  }
  return 'default';
}

function buildReply(type) {
  switch (type) {
    case 'produtos':
      return {
        text: 'Os sistemas e projetos da FREDTECH incluem: FREDTECH Scholarium (Gestão Acadêmica), FREDTECH ORACULUM® (IA), CONVERSIO · PDFlex (Conversor de PDF), HubTrack CRM, Nexus 2, Pizzaria Bela Napoli, Pizzaria MVC (Python), Footsim e RPG — todos reunidos na janela FGA Produtos e no GitHub @FREDTECHSYSTEMS!',
        windowId: 'produtos',
        actionLabel: 'Abrir janela FGA Produtos',
      };
    case 'holding':
      return {
        text: 'A FGA Holdings está estruturada em 4 empresas: Nexus Tech & Entertainment (tecnologia e games), VerteX (talentos, branding e consultoria), Frederico Goulart Abreu Foundation (impacto social e educação) e FGA Finances (gestão financeira e investimentos).',
        windowId: 'holding',
        actionLabel: 'Abrir janela FGA Holdings',
      };
    case 'curriculo':
      return {
        text: 'Você pode imprimir ou salvar o currículo completo de Frederico Goulart Abreu em PDF agora mesmo clicando no botão abaixo!',
        action: 'print',
        actionLabel: 'Baixar / Imprimir Currículo (PDF)',
      };
    case 'contato':
      return {
        text: 'Você pode falar com Frederico pelo WhatsApp (31) 99766-1377, e-mail fgoulartabreu@outlook.com ou pelo LinkedIn (Contagem, MG · disponível para viagens).',
        windowId: 'contato',
        actionLabel: 'Abrir janela Contato',
      };
    case 'experiencia':
      return {
        text: 'Frederico tem mais de 7 anos de experiência: atua desde Nov/2021 como Auxiliar de Secretaria Escolar na FIEMG (4+ anos) e atuou por 2 anos e 5 meses na AeC Contact Center (operação TIM BKO).',
        windowId: 'experiencia',
        actionLabel: 'Abrir janela Experiência',
      };
    case 'formacao':
      return {
        text: 'Graduado em Gestão de Recursos Humanos (UNOPAR) e cursando Técnico em Desenvolvimento de Sistemas no Senac Minas (conclusão em 2027), além de qualificações no IFSULDEMINAS e certificação em Primeiros Socorros (Lei Lucas).',
        windowId: 'formacao',
        actionLabel: 'Abrir janela Formação',
      };
    case 'habilidades':
      return {
        text: 'Principais competências: Atendimento ao Público (90%), Rotinas Administrativas (88%), Organização de Processos (85%), Recursos Humanos (80%), Informática & Suporte Técnico (80%), Lógica de Programação e Desenvolvimento Web em evolução.',
        windowId: 'habilidades',
        actionLabel: 'Abrir janela Habilidades',
      };
    case 'perfil':
      return {
        text: 'Frederico Goulart Abreu é profissional PCD (CID F70 — Deficiência Intelectual Leve), graduado em RH com 7+ anos de experiência administrativa e em transição de carreira para Desenvolvimento de Sistemas e empreendedorismo com a FGA Holding.',
        windowId: 'perfil',
        actionLabel: 'Abrir janela Meu Perfil',
      };
    default:
      return {
        text: 'Posso apresentar os produtos da FREDTECH / FGA Holding, as 4 empresas da holding, a experiência na FIEMG e AeC, formação acadêmica, habilidades ou abrir os canais de contato e o currículo em PDF!',
        windowId: 'perfil',
        actionLabel: 'Abrir Meu Perfil',
      };
  }
}

export default function FredBotWidget({ isOpen, onToggle, onOpenWindow, onPrintCV }) {
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [inputValue, setInputValue] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [autoVoice, setAutoVoice] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [model, setModel] = useState('fredbot-pro');

  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const autoVoiceRef = useRef(false);

  useEffect(() => {
    autoVoiceRef.current = autoVoice;
  }, [autoVoice]);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, isThinking, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current && inputRef.current.focus(), 160);
    }
  }, [isOpen]);

  const stopSpeech = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speakMessage = useCallback(
    (msg) => {
      if (speakingId === msg.id) {
        stopSpeech();
        return;
      }
      stopSpeech();
      const clean = (msg.text || '').replace(/[*`#_~>🤖🚀🏢💼🎓📄📞]/g, '').trim();
      if (!clean || !('speechSynthesis' in window)) return;

      setSpeakingId(msg.id);
      const utter = new SpeechSynthesisUtterance(clean.slice(0, 900));
      utter.lang = 'pt-BR';
      utter.onend = () => setSpeakingId(null);
      utter.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utter);
    },
    [speakingId, stopSpeech]
  );

  const sendMessage = useCallback(
    (text, presetWindowId = null, presetAction = null) => {
      const trimmed = text.trim();
      if (!trimmed || isThinking) return;

      playFredBotSound(620, 0.08);
      stopSpeech();

      const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
      setMessages((prev) => [...prev, userMsg]);
      setIsThinking(true);

      const delay = model === 'fredbot-fast' ? 280 : 520;
      timerRef.current = setTimeout(() => {
        const type = presetAction === 'print' ? 'curriculo' : presetWindowId || classifyQuery(trimmed);
        const reply = buildReply(type);
        const botMsg = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: reply.text,
          windowId: reply.windowId,
          action: reply.action,
          actionLabel: reply.actionLabel,
        };

        setMessages((prev) => [...prev, botMsg]);
        setIsThinking(false);
        playFredBotSound(760, 0.1);

        if (presetAction === 'print') {
          onPrintCV();
        } else if (presetWindowId) {
          onOpenWindow(presetWindowId);
        }

        if (autoVoiceRef.current) {
          speakMessage(botMsg);
        }
      }, delay);
    },
    [isThinking, model, onOpenWindow, onPrintCV, speakMessage, stopSpeech]
  );

  const handleStopThinking = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsThinking(false);
  };

  const handleReset = () => {
    handleStopThinking();
    stopSpeech();
    setMessages([WELCOME_MSG]);
    playFredBotSound(540, 0.09);
  };

  const handleCopy = (msg) => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(msg.text || '').then(() => {
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId((curr) => (curr === msg.id ? null : curr)), 1500);
    });
  };

  const toggleVoiceDictation = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    const rec = new SR();
    rec.lang = 'pt-BR';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    rec.onresult = (ev) => {
      const transcript = ev.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInputValue('');
        sendMessage(transcript);
      }
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isThinking) return;
    const text = inputValue;
    setInputValue('');
    sendMessage(text);
  };

  const hasSpeechRec = typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const botState = isListening ? 'listening' : isThinking ? 'thinking' : speakingId ? 'speaking' : 'idle';

  return (
    <div
      id="fredtech-assistant"
      className={`oraculum-widget ${isExpanded ? 'is-expanded' : ''}`}
      onClick={(e) => e.stopPropagation()}
    >
      <section className={`panel ${isOpen ? 'open' : ''}`} id="panel" aria-label="Assistente IA FRED-BOT">
        <header className="head">
          <span id="headAvatar" className="bot-avatar-wrap sm">
            <FredBotSvg head state={botState} />
          </span>
          <div className="head-info">
            <div className="head-title-row">
              <strong>FRED-BOT</strong>
              <span className="ora-badge">IA</span>
            </div>
            <small>
              Assistente FREDTECH · <span className="ora-online-dot">● Online</span>
            </small>
          </div>
          <div className="head-actions">
            <button
              type="button"
              className="head-icon-btn"
              title={isExpanded ? 'Reduzir janela' : 'Expandir janela'}
              aria-label={isExpanded ? 'Reduzir janela' : 'Expandir janela'}
              onClick={() => setIsExpanded((v) => !v)}
            >
              {isExpanded ? '⤡' : '⤢'}
            </button>
            <button
              type="button"
              className="head-icon-btn"
              title="Nova conversa"
              aria-label="Nova conversa"
              onClick={handleReset}
            >
              ↻
            </button>
            <button
              type="button"
              className="close"
              id="close"
              aria-label="Fechar"
              onClick={() => onToggle(false)}
            >
              ×
            </button>
          </div>
        </header>

        <div className="ora-toolbar">
          <label htmlFor="oraModelSelect" className="ora-model-label">
            Motor IA:
          </label>
          <select
            id="oraModelSelect"
            className="ora-model-select"
            value={model}
            disabled={isThinking}
            onChange={(e) => setModel(e.target.value)}
          >
            {MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={`ora-voice-toggle ${autoVoice ? 'active' : ''}`}
            title={autoVoice ? 'Desativar leitura automática em voz' : 'Ativar resposta falada automaticamente'}
            onClick={() => {
              const next = !autoVoice;
              setAutoVoice(next);
              if (!next) stopSpeech();
            }}
          >
            {autoVoice ? '🔊 Voz ON' : '🔇 Voz'}
          </button>
        </div>

        {messages.length <= 1 && (
          <div className="ora-quick-bar">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                className="ora-quick-chip"
                disabled={isThinking}
                onClick={() => sendMessage(chip.prompt, chip.windowId || null, chip.action || null)}
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}

        <div className="chat">
          <div className="messages" id="messages" ref={messagesRef} aria-live="polite">
            {messages.map((msg) =>
              msg.sender === 'user' ? (
                <div key={msg.id} className="msg user">
                  {msg.text}
                </div>
              ) : (
                <div key={msg.id} className="msg">
                  <p>{msg.text}</p>
                  {msg.actionLabel && (
                    <button
                      type="button"
                      className="ora-action-link"
                      onClick={() => {
                        if (msg.action === 'print') {
                          onPrintCV();
                        } else if (msg.windowId) {
                          onOpenWindow(msg.windowId);
                        }
                      }}
                    >
                      {msg.actionLabel} →
                    </button>
                  )}
                  {msg.id !== 'welcome' && !isThinking && (
                    <div className="msg-tools">
                      <button
                        type="button"
                        className="msg-tool-btn"
                        title="Copiar resposta"
                        onClick={() => handleCopy(msg)}
                      >
                        {copiedId === msg.id ? '✓ Copiado' : 'Copiar'}
                      </button>
                      <button
                        type="button"
                        className="msg-tool-btn"
                        title={speakingId === msg.id ? 'Parar áudio' : 'Ouvir resposta'}
                        onClick={() => speakMessage(msg)}
                      >
                        {speakingId === msg.id ? '⏹ Parar' : '🔊 Ouvir'}
                      </button>
                    </div>
                  )}
                </div>
              )
            )}

            {isThinking && (
              <div className="msg typing-indicator" id="bot-typing-indicator">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-label">FRED-BOT pensando...</span>
              </div>
            )}
          </div>

          <form className="send" id="form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              id="entry"
              placeholder={isListening ? 'Ouvindo você falar...' : 'Pergunte para o FRED-BOT...'}
              autoComplete="off"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            {hasSpeechRec && !isThinking && (
              <button
                type="button"
                className={`mic-btn ${isListening ? 'listening' : ''}`}
                aria-label={isListening ? 'Parar ditado por voz' : 'Falar por voz'}
                title={isListening ? 'Parar ditado por voz' : 'Falar por voz (pt-BR)'}
                onClick={toggleVoiceDictation}
              >
                🎤
              </button>
            )}
            {isThinking ? (
              <button
                type="button"
                className="stop-btn"
                aria-label="Parar resposta"
                title="Parar resposta"
                onClick={handleStopThinking}
              >
                ■
              </button>
            ) : (
              <button type="submit" aria-label="Enviar" disabled={!inputValue.trim()}>
                ➤
              </button>
            )}
          </form>
        </div>

        <div className="foot">
          <span>
            Assistente <b>FRED-BOT</b> · FREDTECH
          </span>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="foot-wa">
            WhatsApp ↗
          </a>
        </div>
      </section>

      <div className="launcher-wrap vista-mobile-launcher">
        {showBubble && !isOpen && (
          <div
            className="launcher-bubble"
            role="button"
            tabIndex={0}
            onClick={() => {
              playFredBotSound(620, 0.08);
              onToggle(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                playFredBotSound(620, 0.08);
                onToggle(true);
              }
            }}
          >
            <span>
              Olá! Sou o <b>FRED-BOT</b> 🤖 Posso ajudar?
            </span>
            <button
              type="button"
              className="launcher-bubble-close"
              aria-label="Dispensar aviso"
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
              }}
            >
              ×
            </button>
          </div>
        )}
        <button
          type="button"
          className="launcher"
          id="launcher"
          aria-label="Abrir assistente FRED-BOT"
          title="Conversar com o FRED-BOT"
          onClick={() => {
            playFredBotSound(620, 0.08);
            onToggle(!isOpen);
          }}
        >
          <span className="bot-avatar-wrap lg">
            <FredBotSvg head state={botState} />
          </span>
          <i className="online" />
        </button>
      </div>
    </div>
  );
}
