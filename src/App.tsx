import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
  useSearchParams
} from 'react-router-dom';
import './App.css';
import { UsersTable } from './components/UsersTable';
import { QueryProvider } from './network/QueryProvider.tsx';

const RootRedirect = () => {
  const [params] = useSearchParams();
  const hasStart = params.has('_start');
  const hasLimit = params.has('_limit');

  if (!hasStart || !hasLimit) {
    return <Navigate replace to="/?_start=0&_limit=5" />;
  }

  return <UsersTable />;
};

function App() {
  return (
    <QueryProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={<RootRedirect />}
          />
        </Routes>
      </Router>
    </QueryProvider>
  );
}

export default App;
