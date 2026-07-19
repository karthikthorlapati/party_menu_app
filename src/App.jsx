import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { SavedRecipesProvider } from './context/SavedRecipesContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SavedRecipesProvider>
          <AppRoutes />
        </SavedRecipesProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;