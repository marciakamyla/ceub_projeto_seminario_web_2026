import React, { useState, useId } from 'react';
import { useAuth } from '../context/AuthContext';

interface LoginPageProps {
  onSkip?: () => void;
  onSuccess?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSkip, onSuccess }) => {
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const emailId = useId();
  const senhaId = useId();
  const errorId = useId();

  const hasError = errorMsg.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim()) {
      setErrorMsg('O e-mail é obrigatório.');
      return;
    }
    if (!senha) {
      setErrorMsg('A senha é obrigatória.');
      return;
    }

    setLoading(true);
    try {
      await auth.login(email.trim(), senha);
      onSuccess?.();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Falha ao autenticar. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8fafc',
        padding: '1rem',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '440px',
          borderRadius: '10px',
          boxShadow: '0 4px 24px rgba(67,5,78,0.12)',
          margin: 0,
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: 'var(--primary, #43054E)',
            borderRadius: '10px 10px 0 0',
            padding: '2rem 2rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <i className="material-icons" style={{ fontSize: '2.5rem', color: '#fff', display: 'block', marginBottom: '0.5rem' }}>
            school
          </i>
          <h1
            style={{
              color: '#ffffff',
              fontSize: '1.3rem',
              fontWeight: 800,
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            CEUB — Seminário Web 2026
          </h1>
          <p
            style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: '0.9rem',
              margin: '0.4rem 0 0',
            }}
          >
            Faça login para continuar
          </p>
        </div>

        {/* Form */}
        <div className="card-content" style={{ padding: '2rem' }}>
          <form
            id="login-form"
            data-testid="login-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Formulário de login"
          >
            {/* Error alert */}
            {hasError && (
              <div
                role="alert"
                aria-live="polite"
                data-testid="login-error"
                id={errorId}
                style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fca5a5',
                  borderRadius: '6px',
                  padding: '0.75rem 1rem',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#991b1b',
                  fontSize: '0.9rem',
                }}
              >
                <i className="material-icons" style={{ fontSize: '18px', flexShrink: 0 }}>error_outline</i>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Email */}
            <div className="input-field" style={{ marginBottom: '1rem' }}>
              <label htmlFor={emailId} style={{ position: 'static', transform: 'none', fontSize: '0.85rem', color: '#374151', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                E-mail <span aria-hidden="true" style={{ color: '#dc2626' }}>*</span>
              </label>
              <input
                id={emailId}
                data-testid="input-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={hasError ? 'true' : 'false'}
                aria-describedby={hasError ? errorId : undefined}
                disabled={loading}
                placeholder="seu@email.com"
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  border: `1.5px solid ${hasError ? '#ef4444' : '#d1d5db'}`,
                  borderRadius: '6px',
                  fontSize: '1rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  backgroundColor: loading ? '#f9fafb' : '#fff',
                  transition: 'border-color 0.15s',
                }}
              />
            </div>

            {/* Senha */}
            <div className="input-field" style={{ marginBottom: '1.5rem' }}>
              <label htmlFor={senhaId} style={{ position: 'static', transform: 'none', fontSize: '0.85rem', color: '#374151', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
                Senha <span aria-hidden="true" style={{ color: '#dc2626' }}>*</span>
              </label>
              <input
                id={senhaId}
                data-testid="input-senha"
                type="password"
                name="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                autoComplete="current-password"
                required
                aria-required="true"
                aria-invalid={hasError ? 'true' : 'false'}
                aria-describedby={hasError ? errorId : undefined}
                disabled={loading}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.65rem 0.9rem',
                  border: `1.5px solid ${hasError ? '#ef4444' : '#d1d5db'}`,
                  borderRadius: '6px',
                  fontSize: '1rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  backgroundColor: loading ? '#f9fafb' : '#fff',
                  transition: 'border-color 0.15s',
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              data-testid="btn-login"
              disabled={loading}
              className="btn waves-effect waves-light"
              style={{
                width: '100%',
                backgroundColor: 'var(--primary, #43054E)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '1rem',
                padding: '0.75rem',
                borderRadius: '6px',
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                opacity: loading ? 0.75 : 1,
                transition: 'opacity 0.15s',
              }}
              aria-busy={loading}
            >
              {loading ? (
                <>
                  <span
                    style={{
                      display: 'inline-block',
                      width: '18px',
                      height: '18px',
                      border: '2.5px solid rgba(255,255,255,0.4)',
                      borderTopColor: '#fff',
                      borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                    }}
                    aria-hidden="true"
                  />
                  Entrando…
                </>
              ) : (
                <>
                  <i className="material-icons" style={{ fontSize: '18px' }}>login</i>
                  Entrar
                </>
              )}
            </button>

            {/* Skip */}
            {onSkip && (
              <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
                <button
                  type="button"
                  onClick={onSkip}
                  disabled={loading}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#6b7280',
                    fontSize: '0.82rem',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    textDecoration: 'underline',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                  }}
                >
                  Continuar sem login (modo demonstração)
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Spinner keyframe */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
