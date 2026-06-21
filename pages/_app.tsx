import { AppShell } from '../components/AppShell';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <AppShell>
      <Component {...pageProps} />
    </AppShell>
  );
}

export default MyApp;