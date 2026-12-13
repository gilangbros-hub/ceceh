import { render } from 'preact';
import '@fontsource/public-sans/latin-400.css';
import '@fontsource/public-sans/latin-600.css';
import '@fontsource/public-sans/latin-800.css';
import '@fontsource/kalam/latin-700.css';
import './styles/base.css';
import './styles/ui.css';
import './styles/phase1.css';
import './components/career/career.css';
import './styles/phase2.css';
import './styles/phase3.css';
import './styles/phase4.css';
import './styles/phase5.css';
import './components/jobstreet/jobstreet.css';
import { App } from './App';
import { resetAll } from './core/storage';

// ?reset=1 wipes all progress (for Gilang's testing). Hidden from the UI.
const params = new URLSearchParams(location.search);
if (params.has('reset')) {
  resetAll();
  history.replaceState(null, '', location.pathname);
}

render(<App />, document.getElementById('app')!);
