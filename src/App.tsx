import { Router, useRouter } from './router';
import Landing from './pages/Landing';
import SalesPage from './pages/SalesPage';
import ThankYou from './pages/ThankYou';
import CRM from './pages/CRM';

function AppContent() {
  const { currentRoute } = useRouter();

  switch (currentRoute) {
    case '/':
      return <Landing />;
    case '/oferta':
      return <SalesPage />;
    case '/obrigado':
      return <ThankYou />;
    case '/crm':
      return <CRM />;
    default:
      return <Landing />;
  }
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
