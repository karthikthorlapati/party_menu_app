import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/layout/ProtectedRoute.jsx';

import SignInPage from '../pages/SignInPage.jsx';
import MenuPage from '../pages/MenuPage.jsx';
import FoodDetailPage from '../pages/FoodDetailPage.jsx';
import SavedRecipesPage from '../pages/SavedRecipesPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/signin" element={<SignInPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MenuPage />
          </ProtectedRoute>
        }
      />
      <Route path="/menu/:id" element={<FoodDetailPage />} />
      <Route path="/saved-recipes" element={<SavedRecipesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;