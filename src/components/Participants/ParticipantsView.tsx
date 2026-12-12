import React, { useState } from 'react';
import { Check, Plus, UserCheck } from 'lucide-react';
import { Participant, SavedAssessment } from '../../types/assessment';

interface Props {
  participants: Participant[];
  activeParticipantId: string | null;
  assessments: SavedAssessment[];
  onCreateParticipant: (data: Omit<Participant, 'id' | 'createdAt'>) => void;
  onSelectParticipant: (id: string) => void;
  onStartFromParticipant: () => void;
}

export const ParticipantsView: React.FC<Props> = ({
  participants,
  activeParticipantId,
  assessments,
  onCreateParticipant,
  onSelectParticipant,
  onStartFromParticipant,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('');
  const [hasDirectReports, setHasDirectReports] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim()) {
      setFormError('Informe pelo menos o nome completo e o cargo ou função atual.');
      return;
    }
    setFormError('');
    onCreateParticipant({
      name: name.trim(),
      email: email.trim(),
      role: role.trim(),
      department: department.trim() || 'Não informado',
      hasDirectReports,
    });
    setName('');
    setEmail('');
    setRole('');
    setDepartment('');
    setHasDirectReports(false);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Cadastro e Vínculo de Participantes
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Cada avaliação aplicada e seu respectivo relatório são armazenados vinculados ao participante selecionado.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4 lg:col-span-5"
        >
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Cadastrar Novo Participante
          </h2>

          {formError && (
            <div className="rounded border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor="p-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Nome completo *
            </label>
            <input
              id="p-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Mariana Albuquerque"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="p-role" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Cargo ou atuação atual *
            </label>
            <input
              id="p-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Ex.: Coordenadora de Operações ou Analista Sênior"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label htmlFor="p-dept" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Área / Departamento
              </label>
              <input
                id="p-dept"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Ex.: Comercial"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="p-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                E-mail corporativo
              </label>
              <input
                id="p-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@empresa.com"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 pt-1 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={hasDirectReports}
              onChange={(e) => setHasDirectReports(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span>
              Atua com equipe ou liderados formais diretos (quando desmarcado, os relatórios consideram contexto de influência e colaboração entre pares)
            </span>
          </label>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Plus className="h-4 w-4" />
            Cadastrar e Selecionar Participante
          </button>
        </form>

        {/* Participants List */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Participantes Cadastrados ({participants.length})
            </h2>
            {activeParticipantId && (
              <button
                type="button"
                onClick={onStartFromParticipant}
                className="text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
              >
                Ir para Catálogo de Testes
              </button>
            )}
          </div>

          {participants.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <UserCheck className="mx-auto h-8 w-8 text-slate-400" />
              <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Nenhum participante cadastrado ainda
              </div>
              <p className="mx-auto max-w-md text-xs text-slate-500 dark:text-slate-400">
                O sistema não cria perfis fictícios automaticamente. Cadastre o primeiro participante no formulário ao lado para iniciar aplicações reais.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {participants.map((p) => {
                const isActive = p.id === activeParticipantId;
                const count = assessments.filter((a) => a.participantId === p.id).length;
                return (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {p.name}
                        </span>
                        {isActive && (
                          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                            · Ativo
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {p.role} · {p.department} ·{' '}
                        {p.hasDirectReports ? 'Gestão direta' : 'Atuação por influência'} ·{' '}
                        <span className="font-mono-tabular">{count} avaliação(ões)</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectParticipant(p.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isActive && <Check className="h-3.5 w-3.5" />}
                      {isActive ? 'Selecionado' : 'Selecionar'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
