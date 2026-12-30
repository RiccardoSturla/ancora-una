import '@fontsource-variable/gabarito/wght.css';
import './styles.css';
import { render } from 'preact';
import { requestPersistentStorage } from './state/progress';
import { startRemoteCards } from './state/remote';
import { startSession } from './state/session';
import { Effects } from './ui/Effects';
import { Feed } from './ui/Feed';
import { SheetHost } from './ui/sheets/SheetHost';
import { TopBar } from './ui/TopBar';

function App() {
  return (
    <>
      <TopBar />
      <Feed />
      <SheetHost />
      <Effects />
    </>
  );
}

const root = document.getElementById('app');
if (!root) throw new Error('Missing #app element');

startSession();
startRemoteCards();
requestPersistentStorage();
render(<App />, root);
