import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Route = '/' | '/oferta' | '/obrigado' | '/crm';

interface RouterContextType {
  currentRoute: Route;
  searchParams: URLSearchParams;
  navigate: (route: Route, params?: Record<string, string>) => void;
}

const RouterContext = createContext<RouterContextType | null>(null);

export function Router({ children }: { children: ReactNode }) {
  const [currentRoute, setCurrentRoute] = useState<Route>('/');
  const [searchParams, setSearchParams] = useState(new URLSearchParams());

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname as Route;
      setCurrentRoute(path);
      setSearchParams(new URLSearchParams(window.location.search));
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (route: Route, params?: Record<string, string>) => {
    const url = new URL(route, window.location.origin);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
      });
    }
    window.history.pushState({}, '', url);
    setCurrentRoute(route);
    setSearchParams(url.searchParams);
  };

  return (
    <RouterContext.Provider value={{ currentRoute, searchParams, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a Router');
  }
  return context;
}

export function useNavigate() {
  const { navigate } = useRouter();
  return navigate;
}

export function useSearchParams() {
  const { searchParams } = useRouter();
  return searchParams;
}
