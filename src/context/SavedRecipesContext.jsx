// src/context/SavedRecipesContext.jsx

import { createContext, useContext, useState } from 'react';
import { STORAGE_KEYS } from '../utils/storageKeys.js';
import { getStorageItem, setStorageItem } from '../hooks/useLocalStorage.js';

const SavedRecipesContext = createContext(undefined);

export function SavedRecipesProvider({ children }) {
  // Store an array of saved item IDs, hydrated from localStorage
  const [savedIds, setSavedIds] = useState(() =>
    getStorageItem(STORAGE_KEYS.SAVED_RECIPES, [])
  );

  function persist(nextIds) {
    setSavedIds(nextIds);
    setStorageItem(STORAGE_KEYS.SAVED_RECIPES, nextIds);
  }

  function isSaved(id) {
    return savedIds.some((savedId) => String(savedId) === String(id));
  }

  function saveRecipe(id) {
    if (isSaved(id)) return;
    persist([...savedIds, id]);
  }

  function removeRecipe(id) {
    persist(savedIds.filter((savedId) => String(savedId) !== String(id)));
  }

  function toggleSaved(id) {
    if (isSaved(id)) {
      removeRecipe(id);
    } else {
      saveRecipe(id);
    }
  }

  const value = {
    savedIds,
    count: savedIds.length,
    isSaved,
    saveRecipe,
    removeRecipe,
    toggleSaved,
  };

  return (
    <SavedRecipesContext.Provider value={value}>
      {children}
    </SavedRecipesContext.Provider>
  );
}

/**
 * Hook for consuming saved-recipes state/actions in components.
 */
export function useSavedRecipes() {
  const context = useContext(SavedRecipesContext);
  if (context === undefined) {
    throw new Error(
      'useSavedRecipes must be used within a SavedRecipesProvider'
    );
  }
  return context;
}