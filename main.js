import './style.css';

// --- GLOBAL STATE ---
const DEFAULT_STATE = {
    clients: [
        { id: 1, name: 'Alice Silva', email: 'alice@exemplo.pt', phone: '912345678', birthday: '1990-05-12', status: 'Ativo', lastInteraction: '2026-05-10', visits: 12, notes: 'Prefere contacto via WhatsApp.', address: 'Rua das Flores, 123, Lisboa', social: '@alicesilva', profession: 'Advogada', idDocument: '12345678', idValidity: '2030-01-01' },
        { id: 2, name: 'Bruno Costa', email: 'bruno@exemplo.pt', phone: '923456789', birthday: '1985-06-20', status: 'Pendente', lastInteraction: '2026-05-08', visits: 5, notes: 'Interessado em serviços premium.', address: 'Av. Liberdade, 45, Porto', social: '@brunocosta_pro', profession: 'Empresário', idDocument: '87654321', idValidity: '2028-05-12' },
        { id: 3, name: 'Carla Santos', email: 'carla@exemplo.pt', phone: '934567890', birthday: '1992-11-05', status: 'Inativo', lastInteraction: '2026-04-20', visits: 2, notes: 'Cliente antigo.', address: 'Rua do Sol, 8, Braga', social: '', profession: 'Consultora', idDocument: '11223344', idValidity: '2025-12-31' },
    ],
    processes: [
        { id: 1, ref: 'MMC-2024-001', title: 'Recuperação de Créditos', client: 'Alice Silva', status: 'Em Progresso', priority: 'Alta', deadline: '2026-05-15', location: 'Lisboa/Judicial', description: 'Procedimento de Injunção e cobrança de dívida.', assignedTo: 'Dr. Manuel Mendes', serviceType: 'Jurídico' },
        { id: 2, ref: 'MMC-2024-002', title: 'Planeamento Tributário 2026', client: 'Bruno Costa', status: 'Em Análise', priority: 'Média', deadline: '2026-05-20', location: 'Porto', description: 'Otimização fiscal para empresa de retalho.', assignedTo: 'Equipa Fiscal', serviceType: 'Fiscal' },
        { id: 3, ref: 'MMC-2024-003', title: 'Pedido de Nacionalidade', client: 'Alice Silva', status: 'Aguardando', priority: 'Alta', deadline: '2026-05-12', location: 'Lisboa', description: 'Instrução do processo por via da ascendência.', assignedTo: 'Dr. Manuel Mendes', serviceType: 'Administrativo' },
    ],
    financials: [
        { id: 1, desc: 'Faturação de Serviço A', amount: 1250.00, type: 'receita', date: '2026-05-10' },
        { id: 2, desc: 'Licenças de Software', amount: -450.00, type: 'despesa', date: '2026-05-08' },
        { id: 3, desc: 'Prestação B', amount: 3200.00, type: 'receita', date: '2026-05-05' },
    ],
    documents: [
        { id: 1, name: 'contrato_servico_v1.pdf', size: '1.2MB', type: 'PDF' },
        { id: 2, name: 'relatorio_maio.xlsx', size: '450KB', type: 'XLSX' },
        { id: 3, name: 'marca_vector.svg', size: '89KB', type: 'SVG' },
    ],
    tickets: [
        { id: 1, client: 'Alice Silva', subject: 'Dúvida sobre IRS/IVA', status: 'Aberto', priority: 'Alta', date: '2026-05-12', channel: 'WhatsApp', notes: 'Aguarda resposta sobre enquadramento de IVA em serviços externos.' },
        { id: 2, client: 'Bruno Costa', subject: 'NIF/NISS para Colaborador', status: 'Em Resolução', priority: 'Média', date: '2026-05-11', channel: 'E-mail', notes: 'Pedido de agendamento na Segurança Social.' },
    ],
    events: [
        { id: 1, title: 'Consulta Jurídica - Imobiliário', time: '09:00', location: 'Escritório Lisboa', date: '2026-05-12', client: 'Alice Silva', type: 'Jurídico' },
        { id: 2, title: 'Reunião Planeamento Fiscal', time: '15:00', location: 'Global Corp', date: '2026-05-12', client: 'Bruno Costa', type: 'Fiscal' },
    ],
    currentPage: 'dashboard',
    searchQuery: '',
    calendarView: 'month',
    selectedDate: new Date().toISOString().split('T')[0],
    viewMonth: new Date().getMonth(),
    viewYear: new Date().getFullYear(),
    activeCall: null,
    searchClientCall: '',
    whatsappNumbers: [
        { id: 1, operator: 'Dr. Manuel Mendes', dept: 'Administração', number: '912345678', status: 'Ligado', color: '#D4AF37', notes: 'Número principal de consultoria.' },
        { id: 2, operator: 'Suporte Técnico', dept: 'Operacional', number: '923456789', status: 'Desligado', color: '#4ade80', notes: 'Apoio a processos administrativos.' }
    ],
    callCenterActive: false,
    operatorStatus: 'Online',
    callHistory: [
        { id: 1, contact: 'Alice Silva', number: '912345678', date: '2026-05-12', time: '10:30', duration: '05:22', operator: 'Manuel Mendes', type: 'Cliente', result: 'Sucesso', notes: 'Dúvida sobre IVA resolvida.' },
        { id: 2, contact: 'Marco Aurélio', number: '965432100', date: '2026-05-12', time: '14:15', duration: '02:10', operator: 'Manuel Mendes', type: 'Lead', result: 'Agendado', notes: 'Interessado em consultoria fiscal.' }
    ],
    leads: [
        { id: 1, name: 'Marco Aurélio', number: '965432100', email: 'marco@gmail.com', company: 'Império Construções', interest: 'Fiscal', date: '2026-05-12' }
    ],
    callHistoryFilter: 'HOJE'
};

const loadState = () => {
    const saved = JSON.parse(localStorage.getItem('mmconsulting_state')) || {};
    return { ...DEFAULT_STATE, ...saved };
};

let state = loadState();


const saveState = () => {
    localStorage.setItem('mmconsulting_state', JSON.stringify(state));
};


// --- UTILITIES ---
const formatCurrency = (val) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(val);

const isBirthdayToday = (dateStr) => {
    if (!dateStr) return false;
    const today = new Date();
    const bday = new Date(dateStr);
    return today.getMonth() === bday.getMonth() && today.getDate() === bday.getDate();
};

window.sendBirthdayMsg = (clientName, method) => {
    const msg = `Olá ${clientName}, a MMConsulting deseja-lhe um feliz aniversário! Esperamos que tenha um dia fantástico.`;
    alert(`Mensagem enviada via ${method.toUpperCase()} para ${clientName}:\n\n"${msg}"`);
};

// --- UI COMPONENTS ---
const Components = {
    Dashboard: () => {
        const activeCount = (state.processes || []).filter(p => p.status !== 'Concluído').length;
        const totalReceita = (state.financials || []).filter(f => f.type === 'receita').reduce((a, b) => a + b.amount, 0);
        const birthdayClients = (state.clients || []).filter(c => isBirthdayToday(c.birthday));

        return `
        <div class="fade-in">
            <div style="margin-bottom: 56px;">
                <h1 style="font-size: 3.5rem; margin-bottom: 12px; letter-spacing: -3px; font-family: 'Outfit';">GESTÃO <span class="gradient-text">MMCONSULTING</span></h1>
                <p style="color: var(--text-secondary); font-size: 1.1rem; text-transform: uppercase; letter-spacing: 2px; font-weight: 300;">Consultoria Fiscal e Jurídica de Alta Performance</p>
            </div>

            <!-- Birthdays Section -->
            ${birthdayClients.length > 0 ? `
            <div class="glass-card" style="border: 1px solid var(--accent-gold); margin-bottom: 40px; background: rgba(212, 175, 55, 0.05);">
                <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 20px;">
                    <i data-lucide="cake" style="color: var(--accent-gold); width: 32px; height: 32px;"></i>
                    <h3 style="text-transform: uppercase; letter-spacing: 2px; font-size: 1.1rem;">Aniversariantes de Hoje</h3>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px;">
                    ${birthdayClients.map(c => `
                    <div class="glass" style="padding: 20px; border-radius: 16px; display: flex; flex-direction: column; gap: 12px;">
                        <div style="font-weight: 700; font-size: 1.1rem;">${c.name}</div>
                        <div style="display: flex; gap: 8px;">
                            <button class="btn-primary" style="padding: 8px 12px; font-size: 0.7rem;" onclick="window.sendBirthdayMsg('${c.name}', 'whatsapp')">
                                <i data-lucide="message-circle" style="width: 14px; margin-right: 4px;"></i> WhatsApp
                            </button>
                            <button class="btn-secondary" style="padding: 8px 12px; font-size: 0.7rem;" onclick="window.sendBirthdayMsg('${c.name}', 'email')">
                                <i data-lucide="mail" style="width: 14px; margin-right: 4px;"></i> Email
                            </button>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            <!-- Quick Stats -->
            <div class="stats-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; margin-bottom: 56px;">
                <div class="glass-card">
                    <p style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-secondary); margin-bottom: 8px;">Processos em Curso</p>
                    <h2 style="font-size: 2.2rem; font-family: 'Outfit'; font-weight: 800;">${activeCount}</h2>
                    <div style="font-size: 0.75rem; color: #4ade80; margin-top: 8px;">+12% vs mês anterior</div>
                </div>
                <div class="glass-card">
                    <p style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-secondary); margin-bottom: 8px;">Receita Bruta</p>
                    <h2 style="font-size: 2.2rem; font-family: 'Outfit'; font-weight: 800; color: var(--accent-gold);">${formatCurrency(totalReceita)}</h2>
                    <div style="font-size: 0.75rem; color: #4ade80; margin-top: 8px;">Sincronizado com o Banco</div>
                </div>
                <div class="glass-card">
                    <p style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-secondary); margin-bottom: 8px;">Consultas de Hoje</p>
                    <h2 style="font-size: 2.2rem; font-family: 'Outfit'; font-weight: 800;">${state.tickets.filter(t => t.date === new Date().toISOString().split('T')[0]).length}</h2>
                    <div style="font-size: 0.75rem; color: var(--accent-blue); margin-top: 8px;">Tempo médio 4m</div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 32px; margin-bottom: 56px;">
                <div class="glass-card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
                        <h3 style="text-transform: uppercase; letter-spacing: 2px; font-size: 1rem;">Resumo Mensal</h3>
                        <div style="display: flex; gap: 8px;">
                            <button class="btn-secondary" style="padding: 8px 16px; font-size: 0.75rem;" onclick="window.navigate('calendar')">VER AGENDA</button>
                        </div>
                    </div>
                    <!-- Mini Calendar Widget -->
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; text-align: center; margin-bottom: 12px;">
                        ${['D','S','T','Q','Q','S','S'].map(d => `<div style="font-size: 0.65rem; font-weight: 800; color: var(--accent-gold);">${d}</div>`).join('')}
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px;">
                        ${Array.from({length: 31}, (_, i) => {
                            const d = i + 1;
                            const hasEvent = (state.events || []).some(e => e.date === `2026-05-${d.toString().padStart(2, '0')}`);
                            return `<div class="glass" style="padding: 8px; font-size: 0.75rem; border-radius: 8px; text-align: center; ${d === 12 ? 'border-color: var(--accent-blue); font-weight: 800;' : ''} ${hasEvent ? 'background: rgba(212, 175, 55, 0.1);' : ''}">${d}</div>`;
                        }).join('')}
                    </div>
                    <div style="margin-top: 32px;">
                        <h4 style="font-size: 0.8rem; margin-bottom: 16px; color: var(--text-secondary);">VOLUME DE ATIVIDADE (Últimos 7 Dias)</h4>
                        <div class="chart-container" style="height: 120px; display: flex; align-items: flex-end; gap: 10px; padding: 10px 0;">
                            ${[40, 70, 45, 90, 65, 80, 50].map((h, i) => `
                                <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
                                    <div class="chart-bar" style="height: ${h}%; width: 100%; border-radius: 4px; background: linear-gradient(to top, var(--accent-blue), transparent); position: relative;" title="${h}%"></div>
                                    <span style="font-size: 0.6rem; color: var(--text-secondary);">${['S','T','Q','Q','S','S','D'][i]}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div style="margin-top: 32px;">
                        <h4 style="font-size: 0.8rem; margin-bottom: 16px; color: var(--text-secondary);">COMPROMISSOS DE HOJE</h4>
                        <div id="dashboard-calendar-content">
                            ${Components._renderCalendarContent()}
                        </div>
                    </div>
                </div>

                <div class="glass-card" style="background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), transparent);">
                    <h3 style="text-transform: uppercase; letter-spacing: 2px; font-size: 1rem; margin-bottom: 32px;">Atalhos Rápidos</h3>
                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <button class="btn-primary" style="width: 100%; text-align: left; padding: 20px;" onclick="window.showModal('process')">
                            <i data-lucide="plus-circle" style="margin-right: 12px;"></i> NOVO PROCESSO / PROJETO
                        </button>
                        <button class="btn-secondary" style="width: 100%; text-align: left; padding: 20px;" onclick="window.showModal('atendimento')">
                            <i data-lucide="headset" style="margin-right: 12px;"></i> REGISTAR ATENDIMENTO
                        </button>
                        <button class="btn-secondary" style="width: 100%; text-align: left; padding: 20px;" onclick="window.showModal('client')">
                            <i data-lucide="user-plus" style="margin-right: 12px;"></i> ADICIONAR CLIENTE
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `;
    },

    _renderCalendarContent: () => {
        const today = new Date().toISOString().split('T')[0];
        const todayEvents = (state.events || []).filter(e => e.date === today);
        if (todayEvents.length === 0) return `<p style="color: var(--text-secondary); text-align: center; padding: 40px;">Sem compromissos agendados para hoje.</p>`;
        
        return todayEvents.map(e => `
            <div class="glass" style="padding: 16px; border-radius: 12px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; transition: 0.3s;" onmouseover="this.style.borderColor='var(--accent-gold)'" onmouseout="this.style.borderColor='var(--border-glass)'" onclick="window.navigate('calendar'); window.selectCalendarDate('${e.date}')">
                <div style="display: flex; align-items: center; gap: 16px;">
                    <div style="font-weight: 800; color: var(--accent-gold); font-size: 0.9rem; width: 50px;">${e.time}</div>
                    <div>
                        <div style="font-weight: 700; font-size: 0.95rem;">${e.title}</div>
                        <div style="font-size: 0.75rem; color: var(--text-secondary);">${e.client} • ${e.location}</div>
                    </div>
                </div>
                <div class="glass" style="padding: 4px 10px; border-radius: 50px; font-size: 0.65rem; font-weight: 800; border-color: rgba(255,255,255,0.1);">${e.type.toUpperCase()}</div>
            </div>
        `).join('');
    },

    Clients: () => {
        const filtered = (state.clients || []).filter(c => 
            c.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
            c.email.toLowerCase().includes(state.searchQuery.toLowerCase())
        );

        return `
        <div class="fade-in">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 48px; flex-wrap: wrap; gap: 24px;">
                <div>
                    <h1 style="font-size: 2.8rem; letter-spacing: -2px; font-family: 'Outfit';">GESTÃO DE <span class="gradient-text">CLIENTES & CRM</span></h1>
                    <p style="color: var(--text-secondary); margin-top: 6px; text-transform: uppercase; letter-spacing: 2px; font-size: 0.85rem;">Base de dados unificada e inteligência de contacto.</p>
                </div>
                <div style="display: flex; gap: 16px;">
                    <div class="glass" style="padding: 4px 16px; border-radius: 50px; display: flex; align-items: center; gap: 12px; border: 1px solid var(--border-glass);">
                        <i data-lucide="search" style="width: 16px; color: var(--text-secondary);"></i>
                        <input type="text" placeholder="Pesquisar..." style="background: transparent; border: none; color: white; padding: 10px 0; outline: none;" oninput="window.updateSearch(this.value)">
                    </div>
                    <button class="btn-primary" onclick="window.showModal('client')">
                        <i data-lucide="user-plus" style="width: 18px; margin-right: 8px;"></i> NOVO REGISTO
                    </button>
                </div>
            </div>

            <div class="glass-card" style="padding: 0; overflow: hidden;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: rgba(212, 175, 55, 0.05);">
                            <th style="padding: 24px; text-align: left;">IDENTIDADE</th>
                            <th style="padding: 24px; text-align: left;">CONTACTO & MORADA</th>
                            <th style="padding: 24px; text-align: left;">ESTADO</th>
                            <th style="padding: 24px; text-align: center;">VISITAS</th>
                            <th style="padding: 24px; text-align: right;">AÇÕES</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filtered.map(c => `
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.02); transition: 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.02)'" onmouseout="this.style.background='transparent'">
                                <td style="padding: 24px;">
                                    <div style="display: flex; align-items: center; gap: 16px;">
                                        <div class="glass" style="width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-weight: 800; color: var(--accent-gold); border: 1px solid var(--border-glass);">
                                            ${c.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <div style="font-weight: 700; font-size: 1rem;">${c.name}</div>
                                            <div style="font-size: 0.75rem; color: var(--text-secondary);">${c.profession || 'Profissão não definida'}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style="padding: 24px;">
                                    <div style="font-size: 0.85rem; font-weight: 600;">${c.email}</div>
                                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${c.phone} • ${c.address || 'Sem morada'}</div>
                                </td>
                                <td style="padding: 24px;">
                                    <span style="padding: 6px 14px; border-radius: 50px; font-size: 0.65rem; font-weight: 800; background: ${c.status === 'Ativo' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(255,255,255,0.05)'}; color: ${c.status === 'Ativo' ? '#4ade80' : 'var(--text-secondary)'}; border: 1px solid ${c.status === 'Ativo' ? '#4ade80' : 'rgba(255,255,255,0.1)'}; text-transform: uppercase;">
                                        ${c.status}
                                    </span>
                                </td>
                                <td style="padding: 24px; text-align: center;">
                                    <div style="font-family: 'Outfit'; font-weight: 700; font-size: 1.1rem;">${c.visits}</div>
                                </td>
                                <td style="padding: 24px; text-align: right;">
                                    <div style="display: flex; gap: 10px; justify-content: flex-end;">
                                        <a href="https://wa.me/${c.phone.replace(/\s/g, '')}" target="_blank" class="btn-icon" style="border-color: #25D366; color: #25D366;" title="Ligar via WhatsApp"><i data-lucide="phone" style="width: 16px;"></i></a>
                                        <button class="btn-icon" title="Atendimento" onclick="window.navigate('atendimento')"><i data-lucide="headset" style="width: 16px;"></i></button>
                                        <button class="btn-icon" onclick="window.showModal('client', ${c.id})"><i data-lucide="edit-3" style="width: 16px;"></i></button>
                                        <button class="btn-icon" onclick="window.deleteItem('client', ${c.id})"><i data-lucide="trash-2" style="width: 16px; color: #ff4d4d;"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        `;
    },

    Processes: () => `
        <div class="fade-in">
             <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 48px;">
                <div>
                    <h1 style="font-size: 2.8rem; letter-spacing: -2px; font-family: 'Outfit';">PROCESSOS & <span class="gradient-text">CONSULTORIA</span></h1>
                    <p style="color: var(--text-secondary); margin-top: 6px; text-transform: uppercase; letter-spacing: 2px; font-size: 0.85rem;">Gestão de Processos Fiscais e Jurídicos MMConsulting.</p>
                </div>
                <button class="btn-primary" onclick="window.showModal('process')">
                    <i data-lucide="plus" style="width: 18px; margin-right: 8px;"></i> INICIAR NOVO PROCESSO
                </button>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 32px;">
                ${['Em Análise', 'Em Progresso', 'Concluído'].map(status => `
                    <div style="display: flex; flex-direction: column; gap: 24px;">
                        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--border-glass); padding-bottom: 12px;">
                            <h4 style="text-transform: uppercase; font-size: 0.8rem; font-weight: 800; letter-spacing: 2px; color: var(--accent-gold);">${status}</h4>
                            <span class="glass" style="padding: 4px 12px; border-radius: 50px; font-size: 0.75rem; font-weight: 900; background: rgba(255,255,255,0.05);">${(state.processes || []).filter(p => p.status === status).length}</span>
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 20px;">
                            ${(state.processes || []).filter(p => p.status === status).map(p => `
                                <div class="glass-card" style="padding: 24px; border-left: 4px solid ${p.priority === 'Alta' ? '#ff4d4d' : p.priority === 'Média' ? 'var(--accent-blue)' : '#4ade80'}; cursor: pointer; transition: 0.3s;" onclick="window.showModal('process', ${p.id})" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
                                        <span style="font-size: 0.65rem; font-weight: 900; letter-spacing: 1px; color: var(--accent-gold); text-transform: uppercase;">REF: ${p.ref || 'N/A'}</span>
                                        <span style="font-size: 0.65rem; font-weight: 900; letter-spacing: 1px; color: ${p.priority === 'Alta' ? '#ff4d4d' : 'var(--text-secondary)'}; text-transform: uppercase;">PRIORIDADE ${p.priority}</span>
                                    </div>
                                    <h5 style="font-size: 1.2rem; margin-bottom: 8px; font-family: 'Outfit';">${p.title}</h5>
                                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
                                        <div class="glass" style="padding: 4px 10px; border-radius: 4px; font-size: 0.65rem; font-weight: 800; background: rgba(212, 175, 55, 0.1); color: var(--accent-gold);">${p.serviceType || 'Geral'}</div>
                                        <p style="font-size: 0.75rem; color: var(--text-secondary); font-weight: 600;">${p.client.toUpperCase()}</p>
                                    </div>
                                    
                                    <div style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 20px; line-height: 1.5; height: 40px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
                                        ${p.description || 'Sem descrição adicional.'}
                                    </div>

                                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; padding: 12px; border-radius: 12px; background: rgba(255,255,255,0.03);">
                                        <div style="font-weight: 800; font-size: 0.9rem; color: var(--accent-gold);">${p.value ? formatCurrency(parseFloat(p.value)) : '€ 0,00'}</div>
                                        <div style="font-size: 0.65rem; font-weight: 900; color: ${p.payment === 'Liquidado' ? '#4ade80' : p.payment === 'Parcial' ? 'var(--accent-blue)' : '#ffb347'}; text-transform: uppercase;">${p.payment || 'PENDENTE'}</div>
                                    </div>

                                    <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 16px; border-top: 1px solid var(--border-glass);">
                                        <div style="display: flex; align-items: center; gap: 8px;">
                                            <div style="width: 24px; height: 24px; border-radius: 50%; background: var(--accent-blue); display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 900;">${p.assignedTo ? p.assignedTo.split(' ').map(n => n[0]).join('') : 'MM'}</div>
                                            <span style="font-size: 0.7rem; color: var(--text-secondary);">${p.assignedTo || 'Manuel Mendes'}</span>
                                        </div>
                                        <div style="display: flex; gap: 8px;">
                                            <button class="btn-icon" style="width: 28px; height: 28px;" onclick="event.stopPropagation(); window.deleteItem('process', ${p.id})"><i data-lucide="trash-2" style="width: 12px;"></i></button>
                                        </div>
                                    </div>

                                    <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 16px;">
                                        <div style="font-size: 0.75rem; font-weight: 700; color: var(--accent-blue); display: flex; align-items: center; gap: 8px;">
                                            <i data-lucide="calendar" style="width: 14px;"></i> ${p.deadline}
                                        </div>
                                        <select onclick="event.stopPropagation()" onchange="window.moveProcess(${p.id}, this.value)" class="glass" style="font-size: 0.7rem; padding: 6px 12px; border-radius: 50px; background: #0a0a0a; color: white; border-color: rgba(255,255,255,0.1); cursor: pointer;">
                                            <option value="">OPERAÇÕES...</option>
                                            <option value="Em Análise">ANALISAR</option>
                                            <option value="Em Progresso">PROGREDIR</option>
                                            <option value="Concluído">CONCLUIR</option>
                                        </select>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    Atendimento: () => {
        const activeCall = state.activeCall;
        const recognizedClient = activeCall ? (state.clients || []).find(c => c.phone === activeCall.number) : null;

        return `
        <div class="fade-in">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 48px;">
                <div>
                    <h1 style="font-size: 2.8rem; letter-spacing: -2px; font-family: 'Outfit';">CANAL DE <span class="gradient-text">ATENDIMENTO</span></h1>
                    <p style="color: var(--text-secondary); margin-top: 6px; text-transform: uppercase; letter-spacing: 2px; font-size: 0.85rem;">Gestão de Tickets e Experiência do Cliente.</p>
                </div>
                <button class="btn-primary" onclick="window.showModal('atendimento')">
                    <i data-lucide="headset" style="width: 18px; margin-right: 8px;"></i> NOVO PEDIDO
                </button>
            </div>

            ${activeCall ? `
                <div class="glass-card" style="border: 1px solid var(--accent-gold); margin-bottom: 32px; animation: slideIn 0.5s ease;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div style="display: flex; align-items: center; gap: 20px;">
                            <div class="pulse-ring" style="width: 40px; height: 40px;"></div>
                            <div>
                                <div style="font-size: 0.7rem; color: var(--accent-gold); font-weight: 800; letter-spacing: 1px;">CHAMADA ATIVA</div>
                                <div style="font-size: 1.2rem; font-weight: 800;">${recognizedClient ? recognizedClient.name : activeCall.number}</div>
                            </div>
                        </div>
                        <div style="display: flex; gap: 12px;">
                             ${recognizedClient ? `
                                <button class="btn-secondary" onclick="window.showModal('client', ${recognizedClient.id})">FICHA CLIENTE</button>
                                <button class="btn-primary" onclick="window.convertCallTo('process')">NOVO PROCESSO</button>
                             ` : `
                                <button class="btn-primary" onclick="window.showModal('add_lead', {number: activeCall.number})">CRIAR LEAD</button>
                             `}
                             <button class="btn-secondary" style="color: #ff4d4d;" onclick="window.endCall()">DESLIGAR</button>
                        </div>
                    </div>
                </div>
            ` : ''}

            <div class="glass-card" style="padding: 0; overflow: hidden;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: rgba(212, 175, 55, 0.05);">
                            <th style="padding: 24px; text-align: left;">CLIENTE</th>
                            <th style="padding: 24px; text-align: left;">ASSUNTO / CANAL</th>
                            <th style="padding: 24px; text-align: left;">PRIORIDADE</th>
                            <th style="padding: 24px; text-align: left;">ESTADO</th>
                            <th style="padding: 24px; text-align: right;">AÇÕES</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${(state.tickets || []).map(t => `
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                                <td style="padding: 24px; font-weight: 700;">${t.client}</td>
                                <td style="padding: 24px;">
                                    <div style="font-weight: 600;">${t.subject}</div>
                                    <div style="font-size: 0.7rem; color: var(--accent-blue); text-transform: uppercase;">Via ${t.channel || 'Geral'}</div>
                                </td>
                                <td style="padding: 24px;">
                                    <span style="color: ${t.priority === 'Alta' ? '#ff4d4d' : 'var(--text-secondary)'}; font-size: 0.7rem; font-weight: 800;">${t.priority.toUpperCase()}</span>
                                </td>
                                <td style="padding: 24px;">
                                    <span class="glass" style="padding: 6px 12px; border-radius: 50px; font-size: 0.65rem; font-weight: 800; border-color: ${t.status === 'Aberto' ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)'};">
                                        ${t.status.toUpperCase()}
                                    </span>
                                </td>
                                <td style="padding: 24px; text-align: right;">
                                    <button class="btn-icon" onclick="window.showModal('atendimento', ${t.id})"><i data-lucide="edit-3" style="width: 14px;"></i></button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        `;
    },

    CallCenter: () => {
        const stats = {
            total: (state.callHistory || []).length,
            leads: (state.leads || []).length,
            conversion: ((state.leads || []).length / ((state.callHistory || []).length || 1) * 100).toFixed(1),
            missed: 3
        };

        return `
        <div class="fade-in">
            <!-- Header Inteligente -->
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 48px;">
                <div>
                    <h1 style="font-size: 3.5rem; letter-spacing: -3px; font-family: 'Outfit';">CALL CENTER <span class="gradient-text">INTELIGENTE</span></h1>
                    <p style="color: var(--text-secondary); margin-top: 6px; text-transform: uppercase; letter-spacing: 3px; font-size: 0.85rem; font-weight: 300;">Central de Atendimento Omnichannel MMConsulting</p>
                </div>
                <div class="glass" style="padding: 20px; border-radius: 20px; display: flex; align-items: center; gap: 24px;">
                    <div style="text-align: right;">
                        <div style="font-size: 0.65rem; font-weight: 800; color: var(--accent-gold); letter-spacing: 1px;">MODO DE ATENDIMENTO</div>
                        <div style="font-size: 1.1rem; font-weight: 700;">${state.callCenterActive ? 'OPERACIONAL' : 'INATIVO'}</div>
                    </div>
                    <div class="toggle-switch ${state.callCenterActive ? 'active' : ''}" onclick="window.toggleCallCenter()" style="width: 60px; height: 32px; background: ${state.callCenterActive ? 'var(--accent-gold)' : 'rgba(255,255,255,0.1)'}; border-radius: 30px; position: relative; cursor: pointer; transition: 0.3s;">
                        <div style="position: absolute; width: 24px; height: 24px; background: white; border-radius: 50%; top: 4px; left: ${state.callCenterActive ? '32px' : '4px'}; transition: 0.3s;"></div>
                    </div>
                </div>
            </div>

            <!-- Dashboard de Performance -->
            <div class="dashboard-grid" style="margin-bottom: 40px;">
                <div class="glass-card" style="padding: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.7rem; font-weight: 800; color: var(--text-secondary);">TOTAL CHAMADAS</span>
                        <i data-lucide="phone-incoming" style="width: 16px; color: var(--accent-blue);"></i>
                    </div>
                    <div style="font-size: 2.5rem; font-weight: 800; margin: 12px 0;">${stats.total}</div>
                    <div style="font-size: 0.7rem; color: #4ade80;">+12% desde ontem</div>
                </div>
                <div class="glass-card" style="padding: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.7rem; font-weight: 800; color: var(--text-secondary);">LEADS GERADOS</span>
                        <i data-lucide="user-plus" style="width: 16px; color: var(--accent-gold);"></i>
                    </div>
                    <div style="font-size: 2.5rem; font-weight: 800; margin: 12px 0;">${stats.leads}</div>
                    <div style="font-size: 0.7rem; color: var(--accent-gold);">${stats.conversion}% Conversão</div>
                </div>
                <div class="glass-card" style="padding: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.7rem; font-weight: 800; color: var(--text-secondary);">OPERADORES ATIVOS</span>
                        <i data-lucide="headset" style="width: 16px; color: #4ade80;"></i>
                    </div>
                    <div style="font-size: 2.5rem; font-weight: 800; margin: 12px 0;">${(state.whatsappNumbers || []).filter(n => n.status === 'Ligado').length}</div>
                    <div style="font-size: 0.7rem; color: var(--text-secondary);">Sistema em Tempo Real</div>
                </div>
                <div class="glass-card" style="padding: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.7rem; font-weight: 800; color: var(--text-secondary);">TMA MÉDIO</span>
                        <i data-lucide="clock" style="width: 16px; color: #f87171;"></i>
                    </div>
                    <div style="font-size: 2.5rem; font-weight: 800; margin: 12px 0;">04:15</div>
                    <div style="font-size: 0.7rem; color: #f87171;">Chamadas Perdidas: ${stats.missed}</div>
                </div>
            </div>

            <div class="atendimento-main-layout" style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 32px;">
                <!-- Coluna Esquerda: Números e Controlo -->
                <div style="display: flex; flex-direction: column; gap: 32px;">
                    <div class="glass-card">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                            <h3 style="font-size: 1.1rem; letter-spacing: 1px;">NÚMEROS DE <span class="gradient-text">ATENDIMENTO</span></h3>
                            <button class="btn-icon" onclick="window.showModal('add_whatsapp')"><i data-lucide="plus"></i></button>
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 16px;">
                            ${(state.whatsappNumbers || []).map(n => `
                                <div class="glass" style="padding: 16px; border-radius: 16px; border-left: 4px solid ${n.color};">
                                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                                        <div>
                                            <div style="font-weight: 800; font-size: 0.9rem;">${n.operator}</div>
                                            <div style="font-size: 0.7rem; color: var(--text-secondary);">${n.dept}</div>
                                        </div>
                                        <div style="font-size: 0.6rem; padding: 4px 8px; border-radius: 4px; background: ${n.status === 'Ligado' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)'}; color: ${n.status === 'Ligado' ? '#4ade80' : '#f87171'}; font-weight: 800;">
                                            ${n.status.toUpperCase()}
                                        </div>
                                    </div>
                                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
                                        <div style="font-family: 'Outfit'; font-size: 0.8rem; font-weight: 700;">${n.number}</div>
                                        <div style="display: flex; gap: 8px;">
                                            <button class="btn-icon" style="width: 28px; height: 28px;" onclick="window.showModal('connect_whatsapp')"><i data-lucide="qr-code" style="width: 14px;"></i></button>
                                            <button class="btn-icon" style="width: 28px; height: 28px;" onclick="window.toggleWhatsappStatus(${n.id})"><i data-lucide="power" style="width: 14px;"></i></button>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="glass-card" style="background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), transparent);">
                        <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
                            <i data-lucide="brain-circuit" style="color: var(--accent-gold);"></i>
                            <h4 style="font-size: 0.9rem; letter-spacing: 1px;">IA MMCONSULTING</h4>
                        </div>
                        <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.6;">
                            A Inteligência Artificial está a monitorizar os padrões de chamadas. Sugerimos ativar o modo de redirecionamento automático para o Suporte após as 18h.
                        </p>
                    </div>
                </div>

                <!-- Coluna Direita: Histórico e Atividade -->
                <div style="display: flex; flex-direction: column; gap: 32px;">
                    <div class="glass-card" style="padding: 0;">
                        <div style="padding: 24px; border-bottom: 1px solid var(--border-glass); display: flex; justify-content: space-between; align-items: center;">
                            <h3 style="font-size: 1.1rem; letter-spacing: 1px;">HISTÓRICO DE <span class="gradient-text">CHAMADAS</span></h3>
                            <div style="display: flex; gap: 8px;">
                                <button class="btn-tab ${state.callHistoryFilter === 'HOJE' ? 'active' : ''}" onclick="window.setCallHistoryFilter('HOJE')" style="font-size: 0.6rem;">HOJE</button>
                                <button class="btn-tab ${state.callHistoryFilter === 'SEMANA' ? 'active' : ''}" onclick="window.setCallHistoryFilter('SEMANA')" style="font-size: 0.6rem;">SEMANA</button>
                                <button class="btn-tab ${state.callHistoryFilter === 'MÊS' ? 'active' : ''}" onclick="window.setCallHistoryFilter('MÊS')" style="font-size: 0.6rem;">MÊS</button>
                            </div>
                        </div>
                        <div style="overflow-x: auto;">
                            <table style="width: 100%; font-size: 0.85rem;">
                                <thead>
                                    <tr style="background: rgba(255,255,255,0.02);">
                                        <th style="padding: 16px;">CONTACTO</th>
                                        <th style="padding: 16px;">DATA/HORA</th>
                                        <th style="padding: 16px;">DURAÇÃO</th>
                                        <th style="padding: 16px;">OPERADOR</th>
                                        <th style="padding: 16px; text-align: right;">OPERAÇÕES</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${(state.callHistory || []).map(h => `
                                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.01);">
                                            <td style="padding: 16px;">
                                                <div style="font-weight: 700;">${h.contact}</div>
                                                <div style="font-size: 0.65rem; color: var(--accent-gold);">${h.type.toUpperCase()}</div>
                                            </td>
                                            <td style="padding: 16px;">
                                                <div>${h.date}</div>
                                                <div style="font-size: 0.7rem; color: var(--text-secondary);">${h.time}</div>
                                            </td>
                                            <td style="padding: 16px;">${h.duration}</td>
                                            <td style="padding: 16px;">${h.operator}</td>
                                            <td style="padding: 16px; text-align: right;">
                                                <button class="btn-icon" style="width: 28px; height: 28px;" onclick="window.viewCallDetails(${h.id})"><i data-lucide="eye" style="width: 14px;"></i></button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Modal Simulado de Chamada Entrante (Apenas visual se callCenterActive) -->
            ${state.callCenterActive && state.activeCall ? `
                <div class="glass fade-in" style="position: fixed; bottom: 32px; right: 32px; width: 400px; padding: 24px; border-radius: 24px; z-index: 9999; border: 2px solid var(--accent-gold); box-shadow: 0 0 50px rgba(0,0,0,0.5);">
                    <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 20px;">
                        <div class="pulse-ring" style="width: 50px; height: 50px;"></div>
                        <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--accent-gold); display: flex; align-items: center; justify-content: center; position: absolute; left: 24px;">
                            <i data-lucide="phone-incoming" style="color: black; width: 24px;"></i>
                        </div>
                        <div style="margin-left: 58px;">
                            <div style="font-size: 0.7rem; color: var(--accent-gold); font-weight: 800;">CHAMADA ENTRANTE...</div>
                            <div style="font-size: 1.2rem; font-weight: 800;">${state.activeCall.contact || state.activeCall.number}</div>
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        <button class="btn-primary" style="background: #25D366; border: none;" onclick="window.acceptCall()">ACEITAR</button>
                        <button class="btn-secondary" style="color: #ff4d4d;" onclick="window.endCall()">RECUSAR</button>
                    </div>
                </div>
            ` : ''}
        </div>
        `;
    },

    Finance: () => `
        <div class="fade-in">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 48px;">
                <div>
                    <h1 style="font-size: 2.8rem; letter-spacing: -2px; font-family: 'Outfit';">GESTÃO <span class="gradient-text">FINANCEIRA</span></h1>
                    <p style="color: var(--text-secondary); margin-top: 6px; text-transform: uppercase; letter-spacing: 2px; font-size: 0.85rem;">Fluxo de Caixa e Planeamento de Ativos.</p>
                </div>
                <button class="btn-primary" onclick="alert('Funcionalidade de faturação em desenvolvimento...')">EXPORTAR RELATÓRIO</button>
            </div>
            <div class="stats-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px; margin-bottom: 40px;">
                <div class="glass-card">
                    <p style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-secondary); margin-bottom: 8px;">Receitas Brutas</p>
                    <h2 style="font-size: 1.8rem; font-weight: 800; color: #4ade80;">+ ${formatCurrency((state.financials || []).filter(f => f.type === 'receita').reduce((a,b)=>a+b.amount,0))}</h2>
                </div>
                <div class="glass-card">
                    <p style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-secondary); margin-bottom: 8px;">Despesas Totais</p>
                    <h2 style="font-size: 1.8rem; font-weight: 800; color: #ff4d4d;">- ${formatCurrency(Math.abs((state.financials || []).filter(f => f.type === 'despesa').reduce((a,b)=>a+b.amount,0)))}</h2>
                </div>
                <div class="glass-card">
                    <p style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-secondary); margin-bottom: 8px;">Balanço Líquido</p>
                    <h2 style="font-size: 1.8rem; font-weight: 800; color: white;">${formatCurrency((state.financials || []).reduce((a,b)=>a+b.amount,0))}</h2>
                </div>
            </div>

            <div class="glass-card" style="padding: 0;">
                <table style="width: 100%;">
                    <thead>
                        <tr style="background: rgba(212, 175, 55, 0.05);">
                            <th style="padding: 24px; text-align: left;">DESCRIÇÃO</th>
                            <th style="padding: 24px; text-align: left;">VALOR</th>
                            <th style="padding: 24px; text-align: left;">DATA</th>
                            <th style="padding: 24px; text-align: right;">ESTADO</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${(state.financials || []).map(f => `
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                                <td style="padding: 24px; font-weight: 600;">${f.desc}</td>
                                <td style="padding: 24px; color: ${f.type === 'receita' ? '#4ade80' : '#ff4d4d'}; font-weight: 800;">
                                    ${f.type === 'receita' ? '+' : ''}${formatCurrency(f.amount)}
                                </td>
                                <td style="padding: 24px; color: var(--text-secondary);">${f.date}</td>
                                <td style="padding: 24px; text-align: right;">
                                    <span class="glass" style="padding: 4px 12px; border-radius: 50px; font-size: 0.65rem; border-color: rgba(255,255,255,0.05);">
                                        LIQUIDADO
                                    </span>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `,

    Documents: () => `
        <div class="fade-in">
            <div style="margin-bottom: 48px;">
                <h1 style="font-size: 2.8rem; letter-spacing: -2px; font-family: 'Outfit';">ARQUIVO <span class="gradient-text">DIGITAL</span></h1>
                <p style="color: var(--text-secondary); margin-top: 6px; text-transform: uppercase; letter-spacing: 2px; font-size: 0.85rem;">Gestão Segura de Ativos Intelectuais e Documentais.</p>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 32px;">
                <div class="glass-card">
                    <h3 style="font-size: 1.1rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 32px;">Ficheiros Recentes</h3>
                    <div style="display: grid; gap: 16px;">
                        ${(state.documents || []).length === 0 ? '<p style="color: var(--text-secondary); font-size: 0.85rem;">Nenhum ficheiro carregado.</p>' : ''}
                        ${(state.documents || []).map(d => `
                            <div class="glass" style="padding: 20px; border-radius: 16px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; transition: 0.3s;" onmouseover="this.style.borderColor='var(--accent-blue)'" onmouseout="this.style.borderColor='var(--border-glass)'">
                                <div style="display: flex; align-items: center; gap: 16px;">
                                    <i data-lucide="file-text" style="color: var(--accent-blue);"></i>
                                    <div>
                                        <div style="font-weight: 700;">${d.name}</div>
                                        <div style="font-size: 0.75rem; color: var(--text-secondary);">${d.size} • ${d.type}</div>
                                    </div>
                                </div>
                                <div style="display: flex; gap: 12px;">
                                    <button class="btn-icon" style="width: 32px; height: 32px;" onclick="window.viewFile(${d.id})"><i data-lucide="eye" style="width: 14px;"></i></button>
                                    <button class="btn-icon" style="width: 32px; height: 32px;" onclick="window.downloadFile(${d.id})"><i data-lucide="download" style="width: 14px;"></i></button>
                                    <button class="btn-icon" style="width: 32px; height: 32px;" onclick="window.deleteItem('document', ${d.id})"><i data-lucide="trash-2" style="width: 14px; color: #ff4d4d;"></i></button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="glass-card">
                    <h3 style="font-size: 1.1rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 32px;">Carregar Ficheiros</h3>
                    <input type="file" id="file-upload" style="display: none;" onchange="window.handleFileUpload(event)">
                    <div style="border: 2px dashed var(--border-glass); border-radius: 20px; padding: 40px; text-align: center; cursor: pointer; transition: 0.3s;" onclick="document.getElementById('file-upload').click()" onmouseover="this.style.borderColor='var(--accent-gold)'" onmouseout="this.style.borderColor='var(--border-glass)'">
                        <i data-lucide="upload-cloud" style="width: 48px; height: 48px; color: var(--accent-blue); margin-bottom: 16px;"></i>
                        <p style="font-size: 0.85rem; color: var(--text-secondary);">Arraste ficheiros para aqui ou clique para selecionar.</p>
                    </div>
                </div>
            </div>
        </div>
    `,

    Brain: () => `
        <div class="fade-in">
            <div style="margin-bottom: 48px; text-align: center;">
                <h1 style="font-size: 3.5rem; letter-spacing: -3px; font-family: 'Outfit';">CENTRO DE <span class="gradient-text">INTELIGÊNCIA ATIVA</span></h1>
                <p style="color: var(--text-secondary); margin-top: 12px; text-transform: uppercase; letter-spacing: 3px; font-size: 1rem;">A inteligência digital da sua operação em tempo real.</p>
            </div>

            <!-- AI Metrics Grid -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; margin-bottom: 48px;">
                <div class="glass-card" style="text-align: center; border-bottom: 3px solid var(--accent-blue);">
                    <div style="font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px;">Eficiência Operacional</div>
                    <div style="font-size: 2.5rem; font-family: 'Outfit'; font-weight: 800; color: var(--accent-blue);">94.2%</div>
                    <div style="font-size: 0.75rem; color: #4ade80; margin-top: 5px;">↑ 2.4% este mês</div>
                </div>
                <div class="glass-card" style="text-align: center; border-bottom: 3px solid var(--accent-gold);">
                    <div style="font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px;">Previsão de Receita</div>
                    <div style="font-size: 2.5rem; font-family: 'Outfit'; font-weight: 800; color: var(--accent-gold);">+18%</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 5px;">Projeção para Q3</div>
                </div>
                <div class="glass-card" style="text-align: center; border-bottom: 3px solid #a855f7;">
                    <div style="font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px;">Processamento IA</div>
                    <div style="font-size: 2.5rem; font-family: 'Outfit'; font-weight: 800; color: #a855f7;">0.4s</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 5px;">Tempo de resposta</div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 32px; align-items: start;">
                <!-- AI Insights -->
                <div style="display: flex; flex-direction: column; gap: 24px;">
                    <h3 style="font-family: 'Outfit'; font-size: 1.2rem; letter-spacing: 1px; display: flex; align-items: center; gap: 12px;">
                        <i data-lucide="zap" style="color: var(--accent-gold); width: 20px;"></i> SUGESTÕES ESTRATÉGICAS
                    </h3>
                    
                    <div class="glass" style="padding: 24px; border-radius: 20px; background: rgba(212, 175, 55, 0.03); border-left: 4px solid var(--accent-gold);">
                        <h4 style="font-size: 0.9rem; margin-bottom: 8px; color: var(--accent-gold);">Oportunidade Detetada</h4>
                        <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">Identificamos um padrão de atraso em processos operacionais. Sugerimos antecipar o envio de documentação em 48h para evitar gargalos.</p>
                    </div>

                    <div class="glass" style="padding: 24px; border-radius: 20px; background: rgba(0, 163, 255, 0.03); border-left: 4px solid var(--accent-blue);">
                        <h4 style="font-size: 0.9rem; margin-bottom: 8px; color: var(--accent-blue);">Otimização do CRM</h4>
                        <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">O cliente "Mariana Silva" não recebe contacto há 15 dias, mas o seu processo está em fase crítica. Recomenda-se um agendamento imediato.</p>
                        <button class="btn-secondary" style="margin-top: 16px; width: 100%; font-size: 0.75rem;" onclick="window.navigate('atendimento')">AGIR AGORA</button>
                    </div>
                </div>

                <!-- AI Chat Interface -->
                <div class="glass-card" style="padding: 0; display: flex; flex-direction: column; height: 500px; position: relative; overflow: hidden;">
                    <div style="padding: 20px; border-bottom: 1px solid var(--border-glass); display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.02);">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div style="width: 10px; height: 10px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 10px #4ade80;"></div>
                            <span style="font-weight: 700; font-size: 0.85rem; letter-spacing: 1px;">MMCONSULTING AI V1.0</span>
                        </div>
                        <i data-lucide="more-vertical" style="width: 16px; color: var(--text-secondary);"></i>
                    </div>

                    <div style="flex: 1; padding: 24px; overflow-y: auto; display: flex; flex-direction: column; gap: 20px;" id="ai-chat-box">
                        <div style="display: flex; gap: 12px;">
                            <div class="glass" style="width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--accent-gold);">
                                <i data-lucide="bot" style="width: 16px; color: var(--primary);"></i>
                            </div>
                            <div class="glass" style="padding: 14px 20px; border-radius: 0 20px 20px 20px; max-width: 80%; font-size: 0.9rem; line-height: 1.5;">
                                Olá! Sou o Assistente Inteligente da MMConsulting. Posso ajudar a analisar processos fiscais, gerar relatórios jurídicos ou agendar consultas. O que precisa para hoje?
                            </div>
                        </div>

                        <div style="display: flex; gap: 12px; align-self: flex-end; flex-direction: row-reverse;">
                            <div class="glass" style="width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--accent-blue);">
                                <i data-lucide="user" style="width: 16px; color: white;"></i>
                            </div>
                            <div style="background: var(--accent-blue); padding: 14px 20px; border-radius: 20px 0 20px 20px; max-width: 80%; font-size: 0.9rem; color: white; line-height: 1.5;">
                                Como está o desempenho da minha equipa esta semana?
                            </div>
                        </div>

                        <div style="display: flex; gap: 12px;">
                            <div class="glass" style="width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--accent-gold);">
                                <i data-lucide="bot" style="width: 16px; color: var(--primary);"></i>
                            </div>
                            <div class="glass" style="padding: 14px 20px; border-radius: 0 20px 20px 20px; max-width: 80%; font-size: 0.9rem; line-height: 1.5;">
                                A equipa concluiu 24 processos jurídicos, um aumento de 12% em relação à semana passada. A recuperação de créditos tributários atingiu 85% da meta mensal. Notei que a conformidade fiscal está excelente.
                            </div>
                        </div>
                    </div>

                    <div style="padding: 20px; background: rgba(0,0,0,0.2);">
                        <div class="glass" style="display: flex; align-items: center; padding: 10px 20px; border-radius: 50px; border: 1px solid var(--border-glass);">
                            <input type="text" id="ai-chat-input" placeholder="Introduza o seu comando..." style="background: transparent; border: none; color: white; flex: 1; padding: 10px; outline: none; font-size: 0.9rem;" onkeypress="if(event.key === 'Enter') window.sendAiMessage()">
                            <button class="btn-icon" style="background: var(--accent-gold); color: var(--primary); border: none;" onclick="window.sendAiMessage()"><i data-lucide="send" style="width: 16px;"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,


    Agenda: () => {
        const selectedEvents = (state.events || []).filter(e => e.id && e.date === state.selectedDate);
        const viewYear = state.viewYear || new Date().getFullYear();
        const viewMonth = (state.viewMonth !== undefined) ? state.viewMonth : new Date().getMonth();
        const monthNames = ["JANEIRO", "FEVEREIRO", "MARÇO", "ABRIL", "MAIO", "JUNHO", "JULHO", "AGOSTO", "SETEMBRO", "OUTUBRO", "NOVEMBRO", "DEZEMBRO"];
        const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const today = new Date().toISOString().split('T')[0];
        
        return `
        <div class="fade-in" style="display: block; width: 100%;">
            <!-- Header Row -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; width: 100%;">
                <div>
                    <h1 style="font-size: 1.3rem; letter-spacing: -1px; font-family: 'Outfit'; margin: 0;">PLANEAMENTO <span class="gradient-text">ESTRATÉGICO</span></h1>
                    <p style="color: var(--text-secondary); margin: 0; text-transform: uppercase; letter-spacing: 1px; font-size: 0.6rem;">Gestão de Atendimentos Fiscais e Jurídicos.</p>
                </div>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <div class="glass" style="display: flex; padding: 3px; border-radius: 10px; gap: 3px;">
                        <button class="${state.calendarView === 'day' ? 'btn-primary' : 'btn-secondary'}" style="padding: 6px 12px; font-size: 0.65rem;" onclick="window.changeCalendarView('day')">DIA</button>
                        <button class="${state.calendarView === 'week' ? 'btn-primary' : 'btn-secondary'}" style="padding: 6px 12px; font-size: 0.65rem;" onclick="window.changeCalendarView('week')">SEM</button>
                        <button class="${state.calendarView === 'month' ? 'btn-primary' : 'btn-secondary'}" style="padding: 6px 12px; font-size: 0.65rem;" onclick="window.changeCalendarView('month')">MÊS</button>
                    </div>
                    <button class="btn-primary" style="padding: 8px 16px; font-size: 0.7rem;" onclick="window.showModal('event')">
                        <i data-lucide="calendar-plus" style="width: 14px; margin-right: 6px;"></i> NOVO
                    </button>
                </div>
            </div>

            <!-- Main Layout Grid -->
            <div style="display: grid; grid-template-columns: 1fr 300px; gap: 16px; align-items: start; width: 100%;">
                <!-- Calendar Section -->
                <div class="calendar-main glass-card" style="padding: 12px; margin: 0; min-height: 0;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <h3 style="font-family: 'Outfit'; letter-spacing: 1px; font-size: 0.9rem; margin: 0;">${monthNames[viewMonth]} <span class="gradient-text">${viewYear}</span></h3>
                        <div style="display: flex; gap: 4px;">
                            <button class="btn-icon" style="width: 24px; height: 24px;" onclick="window.changeMonth(-1)"><i data-lucide="chevron-left" style="width: 12px;"></i></button>
                            <button class="btn-icon" style="width: 24px; height: 24px;" onclick="window.changeMonth(1)"><i data-lucide="chevron-right" style="width: 12px;"></i></button>
                        </div>
                    </div>

                    <!-- Weekday Header -->
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; border-bottom: 1px solid var(--border-glass); padding-bottom: 4px; margin-bottom: 4px;">
                        ${['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'].map(d => `<div style="font-weight: 800; font-size: 0.5rem; color: var(--accent-gold); opacity: 0.7;">${d}</div>`).join('')}
                    </div>

                    <!-- Days Grid -->
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); grid-auto-rows: minmax(40px, auto); gap: 2px; width: 100%;">
                        ${Array.from({length: firstDayOfMonth}).map(() => `<div style="background: rgba(255,255,255,0.01); border-radius: 6px;"></div>`).join('')}
                        ${Array.from({length: daysInMonth}, (_, i) => {
                            const day = i + 1;
                            const dateStr = `${viewYear}-${(viewMonth + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
                            const dayEvents = (state.events || []).filter(e => e.date === dateStr);
                            const isSelected = state.selectedDate === dateStr;
                            const isToday = dateStr === today;

                            return `
                                <div class="calendar-day-cell ${isSelected ? 'selected' : ''}" 
                                     style="min-height: 40px; padding: 4px; cursor: pointer; border-radius: 8px; border: 1px solid ${isSelected ? 'var(--accent-blue)' : (isToday ? 'var(--accent-gold)' : 'var(--border-glass)')}; background: ${isSelected ? 'rgba(0, 163, 255, 0.1)' : (isToday ? 'rgba(212, 175, 55, 0.05)' : 'transparent')}; transition: 0.2s;" 
                                     onclick="window.selectCalendarDate('${dateStr}')">
                                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                        <span style="font-weight: 800; font-size: 0.65rem; color: ${isToday ? 'var(--accent-gold)' : 'white'}; opacity: ${isToday || isSelected ? '1' : '0.4'}">${day}</span>
                                        ${dayEvents.length > 0 ? `<div style="width: 3px; height: 3px; border-radius: 50%; background: var(--accent-gold);"></div>` : ''}
                                    </div>
                                    <div style="display: flex; flex-direction: column; gap: 1px; margin-top: 2px;">
                                        ${dayEvents.slice(0, 1).map(e => `
                                            <div style="font-size: 0.45rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%;">
                                                ${e.title}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Sidebar Section -->
                <div class="details-sidebar" style="width: 300px;">
                    <div class="glass-card" style="padding: 12px; border-top: 3px solid var(--accent-blue);">
                        <h4 style="font-size: 0.6rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">DETALHES DO DIA</h4>
                        <div style="margin-bottom: 12px;">
                            <h2 style="font-family: 'Outfit'; font-size: 1rem; margin: 0;">${new Date(state.selectedDate + 'T00:00:00').toLocaleDateString('pt-PT', { day: 'numeric', month: 'long' })}</h2>
                        </div>

                        <div style="display: flex; flex-direction: column; gap: 8px; max-height: 350px; overflow-y: auto;">
                            ${selectedEvents.length === 0 ? `
                                <div style="text-align: center; padding: 20px; color: var(--text-secondary);">
                                    <p style="font-size: 0.7rem;">Sem compromissos.</p>
                                </div>
                            ` : selectedEvents.map(e => `
                                <div class="glass" style="padding: 10px; border-radius: 12px; border-left: 2px solid ${e.type === 'Consultoria' ? 'var(--accent-blue)' : 'var(--accent-gold)'};">
                                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                        <span style="font-size: 0.7rem; font-weight: 800; color: var(--accent-gold);">${e.time}</span>
                                        <div style="display: flex; gap: 4px;">
                                            <button class="btn-icon" style="width: 20px; height: 20px;" onclick="window.showModal('event', ${e.id})"><i data-lucide="edit-3" style="width: 10px;"></i></button>
                                            <button class="btn-icon" style="width: 20px; height: 20px;" onclick="window.deleteItem('event', ${e.id})"><i data-lucide="trash-2" style="width: 10px; color: #ff4d4d;"></i></button>
                                        </div>
                                    </div>
                                    <h4 style="font-size: 0.75rem; font-weight: 700; margin: 0 0 4px 0;">${e.title}</h4>
                                    <div style="font-size: 0.6rem; color: var(--text-secondary); display: flex; align-items: center; gap: 4px;">
                                        <i data-lucide="user" style="width: 10px;"></i> ${e.client}
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <button class="btn-primary" style="width: 100%; margin-top: 12px; font-size: 0.7rem; padding: 10px;" onclick="window.showModal('event')">
                            NOVO COMPROMISSO
                        </button>
                    </div>

                    <div class="glass-card" style="padding: 16px; margin-top: 12px; background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), transparent);">
                        <h4 style="font-size: 0.65rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">ATIVIDADE</h4>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="flex: 1; height: 4px; background: var(--border-glass); border-radius: 10px; overflow: hidden;">
                                <div style="width: 65%; height: 100%; background: var(--accent-gold);"></div>
                            </div>
                            <span style="font-size: 0.65rem; font-weight: 800;">65%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
    },

    Settings: () => `
        <div class="fade-in">
            <h1 style="font-size: 2.8rem; letter-spacing: -2px; font-family: 'Outfit'; margin-bottom: 48px;">CONFIGURAÇÕES DO <span class="gradient-text">SISTEMA</span></h1>
            
            <div style="display: grid; gap: 32px; max-width: 800px;">
                <div class="glass-card">
                    <h3 style="margin-bottom: 24px;">Preferências de Interface</h3>
                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>Modo Escuro (Obsidian & Gold)</span>
                            <div class="glass" style="width: 50px; height: 24px; border-radius: 50px; position: relative; background: var(--accent-gold);">
                                <div style="position: absolute; right: 4px; top: 4px; width: 16px; height: 16px; border-radius: 50%; background: white;"></div>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>Idioma do Sistema</span>
                            <span style="font-weight: 700;">Português (Portugal)</span>
                        </div>
                    </div>
                </div>
                <div class="glass-card">
                    <h3 style="margin-bottom: 24px;">Conta e Segurança</h3>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 24px;">Utilizador: <strong>Administrador Principal</strong></p>
                    <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                        <button class="btn-secondary">ALTERAR PALAVRA-PASSE</button>
                        <button class="btn-secondary" style="color: #ff4d4d; border-color: #ff4d4d;" onclick="window.resetSystem()">RESET TOTAL DO SISTEMA</button>
                                                <button class="btn-secondary">EXPORTAR DADOS (CSV)</button>
                    </div>
                </div>
            </div>
        </div>
        `
};

// --- LOGIC FUNCTIONS ---

window.updateSearch = (val) => {
    state.searchQuery = val;
    navigate(state.currentPage);
};

window.changeMonth = (offset) => {
    state.viewMonth += offset;
    if (state.viewMonth < 0) {
        state.viewMonth = 11;
        state.viewYear--;
    } else if (state.viewMonth > 11) {
        state.viewMonth = 0;
        state.viewYear++;
    }
    saveState();
    navigate('agenda');
};

window.selectCalendarDate = (date) => {
    state.selectedDate = date;
    saveState();
    navigate('agenda');
};

window.changeCalendarView = (view) => {
    state.calendarView = view;
    saveState();
    navigate('agenda');
};

window.simulateIncomingCall = () => {
    // Escolher um número aleatório de um cliente existente ou um novo
    const clientsList = state.clients || [];
    const existingClient = clientsList[Math.floor(Math.random() * clientsList.length)];
    const isKnown = Math.random() > 0.4;
    const number = isKnown && existingClient ? existingClient.phone : `+351 9${Math.floor(Math.random()*90000000 + 10000000)}`;
    
    state.activeCall = { number, startTime: Date.now() };
    saveState();
    navigate('atendimento');
    
    // Notificação AI
    showAiNotification(`Chamada a entrar de ${isKnown ? existingClient.name : number}...`);
};

window.endCall = () => {
    state.activeCall = null;
    saveState();
    navigate('atendimento');
};

window.updateCallSearch = (val) => {
    state.searchClientCall = val;
    saveState();
    navigate('atendimento');
};

window.selectClientToCall = (id) => {
    state.selectedClientToCall = id;
    saveState();
    navigate('atendimento');
};

window.deselectClientToCall = () => {
    state.selectedClientToCall = null;
    state.searchClientCall = '';
    saveState();
    navigate('atendimento');
};

window.initiateManualCall = (number) => {
    state.activeCall = { number, startTime: Date.now() };
    state.selectedClientToCall = null;
    state.searchClientCall = '';
    saveState();
    navigate('atendimento');
    showAiNotification(`Chamada estabelecida via WhatsApp para ${number}.`);
};

window.convertCallTo = (type) => {
    const call = state.activeCall;
    if (!call) return;
    
    const client = (state.clients || []).find(c => c.phone === call.number);
    
    window.showModal(type);
    
    // Pequeno delay para preencher os campos após o modal abrir
    setTimeout(() => {
        if (type === 'client') {
            document.querySelector('[name="phone"]').value = call.number;
        } else if (client) {
            const clientInput = document.querySelector('[name="client"]') || document.querySelector('[name="client_name"]');
            if (clientInput) clientInput.value = client.name;
        }
    }, 100);
};

function showAiNotification(msg) {
    const banner = document.createElement('div');
    banner.className = 'glass fade-in';
    banner.style = `position: fixed; top: 100px; right: 40px; padding: 20px; border-radius: 16px; border-left: 4px solid var(--accent-gold); z-index: 9999; box-shadow: var(--shadow-premium); background: rgba(5,5,5,0.9); pointer-events: none;`;
    banner.innerHTML = `
        <div style="display: flex; align-items: center; gap: 15px;">
            <div class="pulse" style="width: 12px; height: 12px; background: var(--accent-gold);"></div>
            <div>
                <div style="font-size: 0.65rem; color: var(--accent-gold); font-weight: 800; letter-spacing: 1px;">SISTEMA INTELIGENTE</div>
                <div style="font-size: 0.9rem; font-weight: 700;">${msg}</div>
            </div>
        </div>
    `;
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 4000);
}

window.deleteItem = (type, id) => {
    if (!confirm('Tem a certeza que deseja eliminar este registo?')) return;
    if (type === 'client') state.clients = (state.clients || []).filter(c => c.id != id);
    if (type === 'process') state.processes = (state.processes || []).filter(p => p.id != id);
    if (type === 'atendimento') state.tickets = (state.tickets || []).filter(t => t.id != id);
    if (type === 'event') state.events = (state.events || []).filter(e => e.id != id);
    if (type === 'document') state.documents = (state.documents || []).filter(d => d.id != id);
    saveState();

    navigate(state.currentPage);
};

window.handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!state.documents) state.documents = [];
    
    // Simulate upload delay
    showAiNotification('A carregar ficheiro para a nuvem segura...');
    setTimeout(() => {
        state.documents.unshift({
            id: Date.now(),
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
            type: file.name.split('.').pop().toUpperCase(),
            date: new Date().toISOString().split('T')[0]
        });
        saveState();
        navigate('documents');
        showAiNotification('Ficheiro processado e guardado com sucesso.');
    }, 1500);
};

window.viewFile = (id) => {
    const doc = (state.documents || []).find(d => d.id === id);
    if (doc) alert(`Visualização do ficheiro: ${doc.name} em ambiente seguro.`);
};

window.downloadFile = (id) => {
    const doc = (state.documents || []).find(d => d.id === id);
    if (doc) alert(`A descarregar o ficheiro: ${doc.name}...`);
};

window.moveProcess = (id, newStatus) => {
    if (!newStatus) return;
    const proc = (state.processes || []).find(p => p.id == id);
    if (proc) {
        proc.status = newStatus;
        saveState();
        navigate(state.currentPage);
    }
};

window.showModal = (type, data = null) => {
    const overlay = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    
    overlay.classList.add('active');
    
    if (type === 'client') {
        const c = data ? (state.clients || []).find(cl => cl.id == data) : {};
        title.innerText = data ? 'Editar Perfil do Cliente' : 'Registo de Novo Cliente';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <input type="text" id="m-name" placeholder="Nome Completo" value="${c.name || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <input type="text" id="m-profession" placeholder="Profissão / Cargo" value="${c.profession || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <input type="email" id="m-email" placeholder="E-mail" value="${c.email || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <input type="text" id="m-phone" placeholder="Telemóvel (WhatsApp)" value="${c.phone || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <input type="text" id="m-doc" placeholder="Nº Documento (CC/Passaporte)" value="${c.idDocument || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <input type="date" id="m-validity" placeholder="Validade" value="${c.idValidity || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <input type="date" id="m-birthday" value="${c.birthday || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <input type="text" id="m-social" placeholder="Redes Sociais" value="${c.social || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <input type="text" id="m-address" placeholder="Morada / Localidade" value="${c.address || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <textarea id="m-notes" placeholder="Notas internas..." class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; height: 80px; resize: none;">${c.notes || ''}</textarea>
                <button class="btn-primary" onclick="window.submitModal('client', ${data || 'null'})">GUARDAR ALTERAÇÕES</button>
            </div>
        `;
    } else if (type === 'process') {
        const p = data ? (state.processes || []).find(pr => pr.id == data) : {};
        title.innerText = data ? 'Editar Processo / Projeto' : 'Novo Processo / Projeto';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 12px;">
                    <input type="text" id="m-ref" placeholder="Ref: MMC-2024-XXX" value="${p.ref || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <input type="text" id="m-title" placeholder="Título do Processo / Assunto" value="${p.title || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <select id="m-client" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                        <option value="">Selecionar Cliente</option>
                        ${(state.clients || []).map(c => `<option value="${c.name}" ${p.client === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                    <select id="m-service" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                        <option value="Fiscal" ${p.serviceType === 'Fiscal' ? 'selected' : ''}>Consultoria Fiscal</option>
                        <option value="Jurídico" ${p.serviceType === 'Jurídico' ? 'selected' : ''}>Apoio Jurídico</option>
                        <option value="Administrativo" ${p.serviceType === 'Administrativo' ? 'selected' : ''}>Administrativo / AIMA</option>
                        <option value="Imobiliário" ${p.serviceType === 'Imobiliário' ? 'selected' : ''}>Imobiliário</option>
                    </select>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <input type="text" id="m-location" placeholder="Entidade / Tribunal / Conservatória" value="${p.location || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <input type="text" id="m-assigned" placeholder="Responsável (Ex: Dr. Manuel)" value="${p.assignedTo || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <select id="m-priority" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                        <option value="Urgente" ${p.priority === 'Urgente' ? 'selected' : ''}>Urgente</option>
                        <option value="Alta" ${p.priority === 'Alta' ? 'selected' : ''}>Alta</option>
                        <option value="Média" ${p.priority === 'Média' ? 'selected' : ''}>Média</option>
                        <option value="Baixa" ${p.priority === 'Baixa' ? 'selected' : ''}>Baixa</option>
                    </select>
                    <input type="date" id="m-deadline" value="${p.deadline || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <input type="number" id="m-value" placeholder="Honorários Previstos (€)" value="${p.value || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <select id="m-payment" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                        <option value="Pendente" ${p.payment === 'Pendente' ? 'selected' : ''}>Pagamento Pendente</option>
                        <option value="Parcial" ${p.payment === 'Parcial' ? 'selected' : ''}>Liquidado Parcialmente</option>
                        <option value="Liquidado" ${p.payment === 'Liquidado' ? 'selected' : ''}>Totalmente Liquidado</option>
                    </select>
                </div>
                <textarea id="m-description" placeholder="Descrição detalhada e objetivos do processo..." class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; height: 100px; resize: none;">${p.description || ''}</textarea>
                <button class="btn-primary" onclick="window.submitModal('process', ${data || 'null'})">FINALIZAR E GUARDAR PROCESSO</button>
            </div>
        `;
    } else if (type === 'add_whatsapp') {
        title.innerText = 'Adicionar Número de Atendimento';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <input type="text" id="m-operator" placeholder="Nome do Operador / Responsável" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <input type="text" id="m-number" placeholder="Número WhatsApp (Ex: +351 ...)" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <select id="m-dept" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                        <option value="Geral">Geral</option>
                        <option value="Comercial">Comercial</option>
                        <option value="Suporte">Suporte</option>
                        <option value="Jurídico">Jurídico</option>
                        <option value="Fiscal">Fiscal</option>
                    </select>
                    <input type="color" id="m-color" value="#D4AF37" class="glass" style="padding: 5px; height: 50px; border-radius: 16px; border: 1px solid var(--border-glass); width: 100%;">
                </div>
                <button class="btn-primary" onclick="window.submitModal('add_whatsapp')">REGISTAR OPERADOR</button>
            </div>
        `;
    } else if (type === 'add_lead') {
        const num = data && data.number ? data.number : '';
        title.innerText = 'Converter em Lead de Negócio';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <div style="background: rgba(212, 175, 55, 0.1); padding: 16px; border-radius: 12px; font-size: 0.8rem; color: var(--accent-gold);">
                    <i data-lucide="info" style="width: 14px; margin-right: 8px;"></i> A converter número <strong>${num}</strong> em potencial cliente.
                </div>
                <input type="text" id="m-lead-name" placeholder="Nome do Lead" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <input type="text" id="m-lead-phone" placeholder="Telemóvel" value="${num}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <select id="m-lead-interest" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                    <option value="Consultoria">Interesse em Consultoria</option>
                    <option value="Imobiliário">Interesse Imobiliário</option>
                    <option value="Vistos">Vistos / AIMA</option>
                    <option value="Outro">Outro Assunto</option>
                </select>
                <textarea id="m-lead-notes" placeholder="Notas sobre o interesse..." class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; height: 80px; resize: none;"></textarea>
                <button class="btn-primary" onclick="window.submitModal('add_lead')">CRIAR LEAD NO CRM</button>
            </div>
        `;
        lucide.createIcons();
    } else if (type === 'view_call') {
        const call = (state.callHistory || []).find(h => h.id == data) || {};
        title.innerText = 'Detalhes da Interação';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 24px;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                    <div class="glass" style="padding: 16px; border-radius: 16px;">
                        <div style="font-size: 0.65rem; color: var(--text-secondary);">CONTACTO</div>
                        <div style="font-weight: 800; font-size: 1.1rem;">${call.contact}</div>
                    </div>
                    <div class="glass" style="padding: 16px; border-radius: 16px;">
                        <div style="font-size: 0.65rem; color: var(--text-secondary);">DURAÇÃO</div>
                        <div style="font-weight: 800; font-size: 1.1rem;">${call.duration}</div>
                    </div>
                </div>
                <div class="glass" style="padding: 16px; border-radius: 16px;">
                    <div style="font-size: 0.65rem; color: var(--text-secondary);">HISTÓRICO DA CONVERSA (IA SUMMARY)</div>
                    <p style="font-size: 0.85rem; margin-top: 8px; line-height: 1.6;">O cliente demonstrou interesse em serviços de consultoria fiscal para residência não habitual. Solicitou envio de lista de documentos via e-mail.</p>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <button class="btn-secondary" onclick="window.navigate('atendimento'); document.getElementById('modal-overlay').classList.remove('active');">ABRIR TICKETS</button>
                    <button class="btn-primary" onclick="window.showModal('client', ${state.clients?.[0]?.id || 1})">VER PERFIL</button>
                </div>
            </div>
        `;
    } else if (type === 'connect_whatsapp') {
        title.innerText = 'Conexão via QR Code';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; gap: 24px; padding: 20px 0;">
                <p style="text-align: center; font-size: 0.9rem; color: var(--text-secondary);">Abra o WhatsApp no seu telemóvel e aponte a câmara para este código para sincronizar o operador.</p>
                <div style="width: 220px; height: 220px; background: white; padding: 15px; border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=MMCONSULTING-WA-LINK" alt="QR Code" style="width: 100%; height: 100%;">
                </div>
                <div style="display: flex; align-items: center; gap: 12px; color: #4ade80; font-size: 0.8rem; font-weight: 700;">
                    <span class="pulse-ring" style="width: 10px; height: 10px; position: static;"></span> AGUARDANDO SINCRONIZAÇÃO...
                </div>
                <button class="btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active')">CANCELAR</button>
            </div>
        `;
    } else if (type === 'atendimento') {
        const t = data ? (state.tickets || []).find(ti => ti.id == data) : {};
        title.innerText = data ? 'Editar Pedido' : 'Novo Pedido de Atendimento';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <select id="m-client-select" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;" onchange="if(this.value !== 'manual') document.getElementById('m-client-manual').value = this.value">
                        <option value="manual">-- Digitar Manualmente --</option>
                        ${(state.clients || []).map(c => `<option value="${c.name}" ${t.client === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                    <input type="text" id="m-client-manual" placeholder="Nome do Cliente" value="${t.client || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <input type="text" id="m-subject" placeholder="Assunto" value="${t.subject || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <select id="m-channel" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                        <option value="WhatsApp" ${t.channel === 'WhatsApp' ? 'selected' : ''}>WhatsApp</option>
                        <option value="Chamada" ${t.channel === 'Chamada' ? 'selected' : ''}>Chamada</option>
                        <option value="E-mail" ${t.channel === 'E-mail' ? 'selected' : ''}>E-mail</option>
                        <option value="Presencial" ${t.channel === 'Presencial' ? 'selected' : ''}>Presencial</option>
                    </select>
                    <select id="m-priority" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                        <option value="Baixa" ${t.priority === 'Baixa' ? 'selected' : ''}>Baixa</option>
                        <option value="Média" ${t.priority === 'Média' ? 'selected' : ''}>Média</option>
                        <option value="Alta" ${t.priority === 'Alta' ? 'selected' : ''}>Alta</option>
                    </select>
                </div>
                <textarea id="m-notes" placeholder="Notas..." class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; height: 80px; resize: none;">${t.notes || ''}</textarea>
                <button class="btn-primary" onclick="window.submitModal('atendimento', ${data || 'null'})">GUARDAR PEDIDO</button>
            </div>
        `;
    } else if (type === 'event') {
        const e = data && typeof data !== 'string' ? (state.events || []).find(ev => ev.id == data) : {};
        const initialDate = typeof data === 'string' ? data : (e.date || '');
        title.innerText = data && typeof data !== 'string' ? 'Editar Evento' : 'Agendar Novo Evento';
        body.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <input type="text" id="m-title" placeholder="Título" value="${e.title || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <input type="date" id="m-date" value="${initialDate}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                    <input type="time" id="m-time" value="${e.time || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                </div>
                <select id="m-client" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; background: #0a0a0a;">
                    <option value="Geral">Sem Cliente Específico</option>
                    ${(state.clients || []).map(c => `<option value="${c.name}" ${e.client === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}
                </select>
                <input type="text" id="m-location" placeholder="Local / Link" value="${e.location || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <input type="text" id="m-type" placeholder="Tipo de Evento" value="${e.type || ''}" class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white;">
                <textarea id="m-description" placeholder="Notas adicionais do evento..." class="glass" style="padding: 14px 20px; border-radius: 16px; border: 1px solid var(--border-glass); color: white; height: 80px; resize: none;">${e.description || ''}</textarea>
                <button class="btn-primary" onclick="window.submitModal('event', ${e.id || 'null'})">GUARDAR NA AGENDA</button>
            </div>
        `;
    }
};

window.submitModal = (type, existingId = null) => {
    const data = {};
    
    if (type === 'client') {
        data.name = document.getElementById('m-name').value;
        data.email = document.getElementById('m-email').value;
        data.phone = document.getElementById('m-phone').value;
        data.profession = document.getElementById('m-profession').value;
        data.idDocument = document.getElementById('m-doc').value;
        data.idValidity = document.getElementById('m-validity').value;
        data.birthday = document.getElementById('m-birthday').value;
        data.address = document.getElementById('m-address').value;
        data.notes = document.getElementById('m-notes').value;
        data.social = document.getElementById('m-social').value;
        data.status = 'Ativo';
        data.lastInteraction = new Date().toISOString().split('T')[0];

        if (!data.name || !data.email) return alert('Campos obrigatórios em falta.');

        if (existingId) {
            const idx = (state.clients || []).findIndex(c => c.id == existingId);
            if (idx !== -1) state.clients[idx] = { ...state.clients[idx], ...data };
        } else {
            if (!state.clients) state.clients = [];
            state.clients.unshift({ id: Date.now(), ...data, visits: 0 });
        }
    } else if (type === 'process') {
        data.ref = document.getElementById('m-ref').value;
        data.title = document.getElementById('m-title').value;
        data.client = document.getElementById('m-client').value;
        data.location = document.getElementById('m-location').value;
        data.priority = document.getElementById('m-priority').value;
        data.deadline = document.getElementById('m-deadline').value;
        data.description = document.getElementById('m-description').value;
        data.serviceType = document.getElementById('m-service').value;
        data.assignedTo = document.getElementById('m-assigned').value;
        data.value = document.getElementById('m-value').value;
        data.payment = document.getElementById('m-payment').value;

        if (!data.title || !data.client) return alert('Título e Cliente obrigatórios.');

        if (existingId) {
            const idx = (state.processes || []).findIndex(p => p.id == existingId);
            if (idx !== -1) state.processes[idx] = { ...state.processes[idx], ...data };
        } else {
            if (!state.processes) state.processes = [];
            state.processes.unshift({ id: Date.now(), ...data, status: 'Em Análise' });
        }
    } else if (type === 'atendimento') {
        data.client = document.getElementById('m-client-manual').value;
        data.subject = document.getElementById('m-subject').value;
        data.channel = document.getElementById('m-channel').value;
        data.priority = document.getElementById('m-priority').value;
        data.notes = document.getElementById('m-notes').value;
        data.status = 'Aberto';
        data.date = new Date().toISOString().split('T')[0];

        if (!data.client || !data.subject) return alert('Cliente e Assunto obrigatórios.');

        if (existingId) {
            const idx = (state.tickets || []).findIndex(t => t.id == existingId);
            if (idx !== -1) state.tickets[idx] = { ...state.tickets[idx], ...data };
        } else {
            if (!state.tickets) state.tickets = [];
            state.tickets.unshift({ id: Date.now(), ...data });
        }
    } else if (type === 'event') {
        data.title = document.getElementById('m-title').value;
        data.date = document.getElementById('m-date').value;
        data.time = document.getElementById('m-time').value;
        data.client = document.getElementById('m-client').value;
        data.location = document.getElementById('m-location').value;
        data.type = document.getElementById('m-type').value;
        data.description = document.getElementById('m-description').value;

        if (!data.title || !data.date) return alert('Título e Data obrigatórios.');

        if (existingId) {
            const idx = (state.events || []).findIndex(e => e.id == existingId);
            if (idx !== -1) state.events[idx] = { ...state.events[idx], ...data };
        } else {
            if (!state.events) state.events = [];
            state.events.push({ id: Date.now(), ...data });
        }
    } else if (type === 'add_whatsapp') {
        data.operator = document.getElementById('m-operator').value;
        data.number = document.getElementById('m-number').value;
        data.dept = document.getElementById('m-dept').value;
        data.color = document.getElementById('m-color').value;
        data.status = 'Ligado';

        if (!data.operator || !data.number) return alert('Operador e Número obrigatórios.');

        if (!state.whatsappNumbers) state.whatsappNumbers = [];
        state.whatsappNumbers.push({ id: Date.now(), ...data });
    } else if (type === 'add_lead') {
        data.name = document.getElementById('m-lead-name').value;
        data.phone = document.getElementById('m-lead-phone').value;
        data.interest = document.getElementById('m-lead-interest').value;
        data.notes = document.getElementById('m-lead-notes').value;
        data.status = 'Novo';
        data.date = new Date().toISOString().split('T')[0];

        if (!data.name || !data.phone) return alert('Nome e Telemóvel obrigatórios.');

        if (!state.leads) state.leads = [];
        state.leads.unshift({ id: Date.now(), ...data });
        alert('Lead criado com sucesso no CRM!');
    }
    
    document.getElementById('modal-overlay').classList.remove('active');
    saveState();
    navigate(state.currentPage);
};

window.changeCalendarView = (view) => {
    state.calendarView = view;
    if (state.currentPage === 'dashboard' || state.currentPage === 'calendar') {
        navigate(state.currentPage);
    }
};

window.selectCalendarDate = (date) => {
    state.selectedDate = date;
    navigate('calendar');
};

// --- CALL CENTER FUNCTIONS ---

window.setCallHistoryFilter = (filter) => {
    state.callHistoryFilter = filter;
    saveState();
    navigate(state.currentPage);
};

window.endCall = () => {
    state.activeCall = null;
    saveState();
    navigate(state.currentPage);
};

window.convertCallTo = (type) => {
    const call = state.activeCall;
    if (!call) return;
    
    if (type === 'process') {
        window.showModal('process');
        // Pre-fill logic could be added here
    }
};

window.viewCallDetails = (id) => {
    window.showModal('view_call', id);
};

// --- ROUTING ---

function navigate(pageId) {
    state.currentPage = pageId;
    const renderTarget = document.getElementById('page-render');
    const titleHeader = document.getElementById('page-title');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });

    switch (pageId) {
        case 'dashboard': 
            renderTarget.innerHTML = Components.Dashboard(); 
            titleHeader.innerText = 'Gestão MMConsulting'; 
            break;
        case 'atendimento': 
            renderTarget.innerHTML = Components.Atendimento(); 
            titleHeader.innerText = 'Central de Atendimento'; 
            break;
        case 'clients': 
            renderTarget.innerHTML = Components.Clients(); 
            titleHeader.innerText = 'Gestão de Clientes & CRM'; 
            break;
        case 'processes': 
            renderTarget.innerHTML = Components.Processes(); 
            titleHeader.innerText = 'Processos & Consultoria'; 
            break;
        case 'finance': 
            renderTarget.innerHTML = Components.Finance(); 
            titleHeader.innerText = 'Fluxo Financeiro'; 
            break;
        case 'documents': 
            renderTarget.innerHTML = Components.Documents(); 
            titleHeader.innerText = 'Arquivo Digital Seguro'; 
            break;
        case 'brain': 
            renderTarget.innerHTML = Components.Brain(); 
            titleHeader.innerText = 'Inteligência Ativa IA'; 
            break;
        case 'calendar': 
            renderTarget.innerHTML = Components.Agenda(); 
            titleHeader.innerText = 'Planeamento & Agenda'; 
            break;
        case 'callcenter': 
            renderTarget.innerHTML = Components.CallCenter(); 
            titleHeader.innerText = 'Call Center MMConsulting'; 
            break;
        case 'settings': 
            renderTarget.innerHTML = Components.Settings(); 
            titleHeader.innerText = 'Definições do Sistema'; 
            break;
        default: 
            renderTarget.innerHTML = `<div class="fade-in"><h2>Módulo em Integração...</h2></div>`;
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    saveState();
    lucide.createIcons();
}

window.toggleCallCenter = () => {
    state.callCenterActive = !state.callCenterActive;
    saveState();
    navigate(state.currentPage);
};

window.toggleWhatsappStatus = (id) => {
    const idx = (state.whatsappNumbers || []).findIndex(n => n.id === id);
    if (idx !== -1) {
        state.whatsappNumbers[idx].status = state.whatsappNumbers[idx].status === 'Conectado' ? 'Desconectado' : 'Conectado';
        saveState();
        navigate(state.currentPage);
    }
};

window.acceptCall = () => {
    alert('Chamada Aceite. A abrir ficha de atendimento...');
    state.activeCall = { ...state.activeCall, status: 'In Call' };
    navigate('atendimento');
};

window.navigate = navigate;

window.sendAiMessage = () => {
    const input = document.getElementById('ai-chat-input');
    const box = document.getElementById('ai-chat-box');
    const msg = input.value.trim();
    if (!msg) return;

    // User Message
    box.innerHTML += `
        <div style="display: flex; gap: 12px; align-self: flex-end; flex-direction: row-reverse;" class="fade-in">
            <div class="glass" style="width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--accent-blue);">
                <i data-lucide="user" style="width: 16px; color: white;"></i>
            </div>
            <div style="background: var(--accent-blue); padding: 14px 20px; border-radius: 20px 0 20px 20px; max-width: 80%; font-size: 0.9rem; color: white; line-height: 1.5;">
                ${msg}
            </div>
        </div>
    `;
    input.value = '';
    box.scrollTop = box.scrollHeight;
    lucide.createIcons();

    // AI Response Simulation
    setTimeout(() => {
        let response = "Estou a processar a sua solicitação. Como assistente da MMConsulting, posso ajudá-lo com dados fiscais e jurídicos.";
        if (msg.toLowerCase().includes('cliente')) response = `Temos atualmente ${(state.clients || []).length} clientes registados no sistema. Deseja que eu analise algum perfil específico?`;
        if (msg.toLowerCase().includes('processo')) response = `Existem ${(state.processes || []).filter(p => p.status !== 'Concluído').length} processos ativos. A maioria está concentrada na área fiscal.`;
        
        box.innerHTML += `
            <div style="display: flex; gap: 12px;" class="fade-in">
                <div class="glass" style="width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--accent-gold);">
                    <i data-lucide="bot" style="width: 16px; color: var(--primary);"></i>
                </div>
                <div class="glass" style="padding: 14px 20px; border-radius: 0 20px 20px 20px; max-width: 80%; font-size: 0.9rem; line-height: 1.5;">
                    ${response}
                </div>
            </div>
        `;
        box.scrollTop = box.scrollHeight;
        lucide.createIcons();
    }, 1000);
};

window.toggleMobileSidebar = () => {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.toggle('mobile-active');
    overlay.classList.toggle('active');
};

window.resetSystem = () => {
    if (confirm('ATENÇÃO: Isto irá eliminar todos os dados e restaurar as configurações de fábrica. Continuar?')) {
        localStorage.removeItem('mmconsulting_state');
        location.reload();
    }
};



// --- INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Delegation
    document.addEventListener('click', (e) => {
        if (e.target.closest('.sidebar-toggle')) {
            window.toggleMobileSidebar();
        }
        if (e.target.id === 'sidebar-overlay') {
            window.toggleMobileSidebar();
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => navigate(link.dataset.page));
    });

    const headerSearch = document.getElementById('global-search-header');
    if (headerSearch) {
        headerSearch.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            // Only update if we are in clients or processes
            if (state.currentPage === 'clients' || state.currentPage === 'processes') {
                navigate(state.currentPage);
            }
        });
    }

    document.getElementById('modal-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'modal-overlay') e.target.classList.remove('active');
    });

    const aiMessages = [
        "Sincronização com o núcleo terminada.",
        "Atenção: detetados 3 novos aniversariantes hoje!",
        "A otimizar base de dados de clientes...",
        "IA: Sugestão de contacto para acompanhamento pendente.",
        "Agenda: Reunião estratégica em 15 minutos."
    ];
    let msgIdx = 0;
    setInterval(() => {
        const aiText = document.getElementById('ai-suggestion');
        if (aiText) {
            aiText.style.opacity = '0';
            setTimeout(() => {
                aiText.innerText = aiMessages[msgIdx];
                aiText.style.opacity = '1';
                msgIdx = (msgIdx + 1) % aiMessages.length;
            }, 500);
        }
    }, 8000);

    // Mobile Menu Listeners
    const toggleBtn = document.querySelector('.sidebar-toggle');
    if (toggleBtn) toggleBtn.addEventListener('click', window.toggleMobileSidebar);
    
    const overlay = document.getElementById('sidebar-overlay');
    if (overlay) overlay.addEventListener('click', window.toggleMobileSidebar);

    navigate('dashboard');
});

