import { Navigate } from 'react-router-dom';
import ToolshareLogo from '../composants/ToolshareLogo';
import { roleDestinations } from '../services/auth';
import { useLoginPage } from '../hooks/useLoginPage';

const icons = {
  email: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
      />
    </svg>
  ),
  lock: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    </svg>
  ),
  eyeOff: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
      />
    </svg>
  ),
  eye: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
      />
    </svg>
  ),
};

function LoginField({ id, label, icon, error, trailing, ...inputProps }) {
  return (
    <div className="mb-5">
      <label
        htmlFor={id}
        className="mb-2 text-primary-dark text-sm font-semibold transition-colors group-focus-within:text-primary"
      >
        {label}
      </label>
      <div className="relative flex items-center h-[51px]">
        <input
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={Boolean(error)}
          id={id}
          required
          className={`input-field pl-11 ${trailing ? 'pr-14' : 'pr-4'} ${error ? 'border-red-400' : ''}`}
          {...inputProps}
        />
        <div className="pointer-events-none absolute left-3 text-gray-400">{icon}</div>
        {trailing}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function LoginPage() {
  const { user, form, showPassword, setShowPassword, fieldErrors, error, isSubmitting, updateField, handleSubmit } = useLoginPage();

  if (user) return <Navigate to={roleDestinations[user.role] || '/dashboard'} replace />;

  return (
    <main className="min-h-svh lg:grid lg:grid-cols-[minmax(420px,1fr)_minmax(480px,0.93fr)]">
      <section
        className="relative isolate hidden lg:flex overflow-hidden flex-col min-h-svh p-[43px_clamp(42px,7vw,108px)_32px] text-sage-light bg-gradient-to-br from-primary to-primary-dark"
        aria-label="ToolShare"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-mint/20 rounded-full blur-3xl animate-pulse-glow" />
          <div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary-light/20 rounded-full blur-3xl animate-pulse-glow"
            style={{ animationDelay: '1s' }}
          />
        </div>
        <ToolshareLogo light />
        <div className="relative z-10 flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[540px] animate-slide-up">
            <span className="inline-block text-mint text-[11px] font-bold tracking-[1.5px] uppercase">
              Le partage, tout simplement
            </span>
            <h1 className="mt-[18px] mb-[17px] text-white font-display text-[clamp(42px,5.4vw,66px)] font-bold tracking-[-3.2px] leading-[1.08]">
              Les bons outils
              <br />
              au bon moment.
            </h1>
            <p className="max-w-[400px] text-white/77 text-[15px] leading-[1.75]">
              Réservez le matériel professionnel dont vous avez besoin dans votre magasin ToolShare.
            </p>
          </div>
        </div>
        <div className="relative z-10 flex items-center gap-[10px] pt-[10px] text-white/78 text-[12px]">
          <span className="w-[7px] h-[7px] rounded-full bg-mint animate-pulse" /> Ensemble, on va
          plus loin.
        </div>
      </section>
      <section className="relative flex min-h-svh flex-col overflow-hidden px-[24px] sm:px-[34px] pt-[26px] sm:pt-[42px] pb-[26px] sm:pb-[24px] bg-gradient-to-br from-sage-light to-sage">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(143,184,174,0.15)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,rgba(39,82,75,0.08)_0%,transparent_50%)] pointer-events-none" />
        <div className="brand--mobile flex lg:hidden mb-[clamp(58px,12vh,104px)] relative z-10">
          <ToolshareLogo />
        </div>
        <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-start lg:justify-center py-6">
          <div className="w-full max-w-[408px] animate-slide-up">
            <div className="mb-[33px]">
              <span className="inline-block text-primary text-[10px] font-bold tracking-[1.25px] uppercase">
                Votre espace ToolShare
              </span>
              <h2 className="mt-[11px] mb-[7px] text-gray-900 font-display text-[34px] font-bold tracking-[-1.4px] leading-[1.2]">
                Connectez-vous
              </h2>
              <p className="text-gray-500 text-[14px]">
                Utilisez les identifiants fournis par votre organisation.
              </p>
            </div>
            <form className="flex flex-col" onSubmit={handleSubmit} noValidate>
              <LoginField
                autoComplete="email"
                disabled={isSubmitting}
                error={fieldErrors.email}
                icon={icons.email}
                id="email"
                label="Adresse e-mail"
                name="email"
                onChange={(event) => updateField('email', event.target.value)}
                placeholder="votre@email.com"
                type="email"
                value={form.email}
              />
              <LoginField
                autoComplete="current-password"
                disabled={isSubmitting}
                error={fieldErrors.password}
                icon={icons.lock}
                id="password"
                label="Mot de passe"
                name="password"
                onChange={(event) => updateField('password', event.target.value)}
                placeholder="••••••••"
                trailing={
                  <button
                    aria-label={
                      showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
                    }
                    aria-pressed={showPassword}
                    className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition-colors hover:text-primary-dark focus-visible:text-primary-dark"
                    disabled={isSubmitting}
                    onClick={() => setShowPassword((current) => !current)}
                    type="button"
                  >
                    {showPassword ? icons.eyeOff : icons.eye}
                  </button>
                }
                type={showPassword ? 'text' : 'password'}
                value={form.password}
              />
              {error && (
                <div
                  className="flex items-center gap-2 mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm animate-fade-in"
                  role="alert"
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {error}
                </div>
              )}
              <button
                className="btn-primary h-[51px] mt-2 text-base"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Connexion en cours…
                  </span>
                ) : (
                  'Se connecter'
                )}
              </button>
            </form>
            <p className="flex items-center justify-center gap-2 mt-[37px] pt-[20px] border-t border-gray-200 text-gray-400 text-xs">
              <svg className="w-4 h-4 text-primary-light" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Les comptes sont créés par un administrateur ou un gestionnaire.
            </p>
          </div>
        </div>
        <footer className="relative z-10 mt-auto pt-[28px] text-gray-400 text-xs">
          © 2026 ToolShare · Réservation de matériel
        </footer>
      </section>
    </main>
  );
}
