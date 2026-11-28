import { useEffect, useRef, useState } from 'react';
import { Bot, X, Send, Sparkles, Trash2, MessageCircle, LoaderCircle } from 'lucide-react';
import {
    PERSONAL_INFO,
    SKILL_CATEGORIES,
    PROJECTS,
    WORK_EXPERIENCE,
    EDUCATION_AND_CERTS,
    BANKING_CLIENTS,
    STATS,
} from './JSON/index.ts';
import './PortfolioChatbot.css';

const starterMessage = {
    role: 'assistant',
    content: `Hi! I'm ${PERSONAL_INFO.name}'s portfolio assistant. Ask me about his skills, projects, experience, or how to get in touch.`,
};

const normalise = (value) => value.toLowerCase().replace(/[^a-z0-9+.# ]/g, ' ');

function getLocalAnswer(question) {
    const q = normalise(question);
    const project = PROJECTS.find((item) => q.includes(normalise(item.name)));

    if (/\b(hi|hello|hey|good morning|good evening)\b/.test(q)) {
        return `Hello! I can help you learn about ${PERSONAL_INFO.name}'s skills, projects, experience, and contact details.`;
    }
    if (/\b(contact|email|phone|reach|linkedin|github)\b/.test(q)) {
        return `You can contact ${PERSONAL_INFO.name} at ${PERSONAL_INFO.email} or ${PERSONAL_INFO.phone}. LinkedIn: ${PERSONAL_INFO.linkedin} GitHub: ${PERSONAL_INFO.github}.`;
    }
    if (project) {
        return `${project.name} (${project.category}) — ${project.description} Technologies: ${project.stack.join(', ')}. Key highlights: ${project.highlights.join('; ')}.`;
    }
    if (/\b(project|portfolio work|built|case stud)\b/.test(q)) {
        return `Featured projects include ${PROJECTS.map((item) => `${item.name} (${item.category})`).join(', ')}. Ask me about any one of them for details.`;
    }
    if (/\b(skill|technology|tech stack|frontend|backend|database|devops|tools)\b/.test(q)) {
        const category = Object.keys(SKILL_CATEGORIES).find((key) => q.includes(key.toLowerCase()));
        if (category) {
            return `${category} skills: ${SKILL_CATEGORIES[category].map((skill) => skill.name).join(', ')}.`;
        }
        return Object.entries(SKILL_CATEGORIES)
            .map(([name, skills]) => `${name}: ${skills.map((skill) => skill.name).join(', ')}`)
            .join('\n');
    }
    if (/\b(experience|work|career|company|azlogics|years)\b/.test(q)) {
        const role = WORK_EXPERIENCE[0];
        return `${role.role} at ${role.company} (${role.period}), based in ${role.location}. ${role.description} Highlights include: ${role.achievements.map((item) => item.title).join(', ')}.`;
    }
    if (/\b(education|degree|college|certification)\b/.test(q)) {
        return EDUCATION_AND_CERTS.map((item) => `${item.title} — ${item.institution}${item.year ? ` (${item.year})` : ''}.`).join('\n');
    }
    if (/\b(bank|client|sbi|pnb|bob|boi|csb)\b/.test(q)) {
        return `The portfolio lists these banking clients: ${BANKING_CLIENTS.map((bank) => `${bank.name} (${bank.code})`).join(', ')}.`;
    }
    if (/\b(location|where|based)\b/.test(q)) {
        return `${PERSONAL_INFO.name} is based in ${PERSONAL_INFO.location}.`;
    }
    if (/\b(who are you|about saurabh|who is saurabh|tell me about)\b/.test(q)) {
        return `${PERSONAL_INFO.name} is a ${PERSONAL_INFO.role} with ${PERSONAL_INFO.experienceYears} years of experience. ${PERSONAL_INFO.bio}`;
    }
    if (/\b(stat|achievement|impact|metric)\b/.test(q)) {
        return STATS.map((stat) => `${stat.value} ${stat.label}: ${stat.description}`).join('\n');
    }
    return `I can answer questions using the information published in ${PERSONAL_INFO.name}'s portfolio. Try asking about his React or Node.js skills, TaxCPC, KYC Plus, RITMS, work experience, or contact details.`;
}

export default function PortfolioChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([starterMessage]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const listRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
            inputRef.current?.focus();
        }
    }, [messages, isOpen, isLoading]);

    const sendMessage = async (event) => {
        event?.preventDefault();
        const content = input.trim().slice(0, 500);
        if (!content || isLoading) return;

        const userMessage = { role: 'user', content };
        const nextMessages = [...messages, userMessage];
        setMessages(nextMessages);
        setInput('');
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: nextMessages.slice(-8).map(({ role, content: text }) => ({ role, content: text })) }),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error || 'The AI assistant is temporarily unavailable.');
            setMessages((current) => [...current, { role: 'assistant', content: data.reply }]);
        } catch (requestError) {
            const fallback = getLocalAnswer(content);
            setMessages((current) => [...current, { role: 'assistant', content: fallback }]);
            setError(requestError.message === 'Failed to fetch' ? 'AI connection unavailable — showing a portfolio-based answer.' : 'AI is unavailable — showing a portfolio-based answer.');
        } finally {
            setIsLoading(false);
        }
    };

    const clearChat = () => {
        setMessages([starterMessage]);
        setError('');
    };

    return (
        <div className="portfolio-chatbot" aria-live="polite">
            {isOpen && (
                <section className="portfolio-chat-panel" aria-label="Portfolio chatbot">
                    <header className="portfolio-chat-header">
                        <div className="portfolio-chat-avatar"><Bot size={20} /></div>
                        <div className="portfolio-chat-heading">
                            <strong>Portfolio Assistant</strong>
                            <span><i /> Online · Knows Saurabh's portfolio</span>
                        </div>
                        <button className="portfolio-chat-icon-btn" onClick={clearChat} aria-label="Clear conversation" title="Clear conversation"><Trash2 size={16} /></button>
                        <button className="portfolio-chat-icon-btn" onClick={() => setIsOpen(false)} aria-label="Close chat"><X size={19} /></button>
                    </header>

                    <div className="portfolio-chat-messages" ref={listRef}>
                        <div className="portfolio-chat-note"><Sparkles size={13} /> Answers are based on portfolio information</div>
                        {messages.map((message, index) => (
                            <div className={`portfolio-chat-row ${message.role === 'user' ? 'is-user' : 'is-assistant'}`} key={`${index}-${message.role}`}>
                                {message.role === 'assistant' && <span className="portfolio-chat-small-avatar"><Bot size={14} /></span>}
                                <div className="portfolio-chat-bubble">{message.content}</div>
                            </div>
                        ))}
                        {isLoading && <div className="portfolio-chat-row is-assistant"><span className="portfolio-chat-small-avatar"><Bot size={14} /></span><div className="portfolio-chat-bubble portfolio-chat-typing"><LoaderCircle size={15} className="portfolio-chat-spinner" /> Thinking…</div></div>}
                    </div>

                    {messages.length === 1 && (
                        <div className="portfolio-chat-suggestions">
                            {['What are his main skills?', 'Tell me about TaxCPC', 'How can I contact him?'].map((suggestion) => (
                                <button key={suggestion} onClick={() => { setInput(suggestion); inputRef.current?.focus(); }}>{suggestion}</button>
                            ))}
                        </div>
                    )}
                    {error && <div className="portfolio-chat-fallback">{error}</div>}
                    <form className="portfolio-chat-form" onSubmit={sendMessage}>
                        <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value.slice(0, 500))} placeholder="Ask about skills, projects…" maxLength={500} aria-label="Your message" />
                        <button type="submit" disabled={!input.trim() || isLoading} aria-label="Send message"><Send size={17} /></button>
                    </form>
                    <div className="portfolio-chat-footer">AI responses may be imperfect · Max 500 characters</div>
                </section>
            )}

            <button className={`portfolio-chat-launcher ${isOpen ? 'is-open' : ''}`} onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}>
                {isOpen ? <X size={23} /> : <><MessageCircle size={22} /><span>Ask me</span></>}
            </button>
        </div>
    );
}
