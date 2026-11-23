import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Wordmark } from '../components/BandMark';
import TraceIllustration from '../components/TraceIllustration';

const CAPTEURS = [
  { nom: 'Frigo', detail: 'La température du produit, à garder entre 2 et 8 °C.' },
  { nom: 'Thermostat', detail: 'La température de la salle où se trouve le frigo.' },
  { nom: 'Météo', detail: 'Les conditions extérieures, qui expliquent une partie des variations.' },
];

export default function HomePage() {
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();
  const ctaTo = user ? '/dashboard' : '/login';
  const ctaLabel = user ? 'Ouvrir le tableau de bord' : 'Se connecter';

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      {/* ── En-tête sombre : la courbe de l'enregistreur ─────────────────── */}
      <section className="vc-nav">
        <header className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-8">
          <Link to="/" className="no-underline" aria-label="VigiloChain, accueil"><Wordmark onDark /></Link>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}
              className="h-9 w-9 flex items-center justify-center rounded-[8px] border" style={{ borderColor: 'var(--nav-border)', color: 'var(--nav-text)' }}>
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link to={ctaTo} className="vc-btn vc-btn-primary no-underline h-9">
              <span className="hidden sm:inline">{ctaLabel}</span><span className="sm:hidden">{user ? 'Tableau de bord' : 'Connexion'}</span>
            </Link>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-16 sm:pb-20 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-14 items-center">
          <div>
            <h1 className="text-[42px] sm:text-[58px] leading-[1.0]" style={{ color: '#fff' }}>
              Les mesures de la chaîne du froid <span className="whitespace-nowrap">sont-elles vraies&nbsp;?</span>
            </h1>
            <p className="mt-6 text-[17px] sm:text-[18px] leading-relaxed max-w-[48ch]" style={{ color: 'var(--nav-text)' }}>
              VigiloChain surveille les capteurs qui protègent les produits pharmaceutiques et repère les mesures
              falsifiées par une attaque, même quand elles restent dans la plage autorisée.
            </p>
            <div className="mt-8">
              <Link to={ctaTo} className="vc-btn vc-btn-primary no-underline h-11 px-5 text-[15px]">
                {user ? 'Ouvrir le tableau de bord' : 'Accéder au tableau de bord'}
              </Link>
            </div>
          </div>
          <TraceIllustration className="w-full h-auto" />
        </div>
      </section>

      {/* ── Les capteurs surveillés ──────────────────────────────────────── */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 flex-1">
        <h2 className="text-[24px] leading-tight">Trois capteurs surveillés</h2>
        <div className="mt-6 vc-readouts grid-cols-1 sm:grid-cols-3">
          {CAPTEURS.map(c => (
            <div key={c.nom} className="!p-6">
              <h3 className="text-[17px]">{c.nom}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{c.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-[13px]" style={{ color: 'var(--text-muted)' }}>
          VigiloChain : détection d’intrusions IoT pour la chaîne du froid pharmaceutique
        </div>
      </footer>
    </div>
  );
}
