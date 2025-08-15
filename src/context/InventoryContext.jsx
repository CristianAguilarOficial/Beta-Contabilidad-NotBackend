// src/context/InventoryContext.jsx
import { createContext, useContext, useState } from 'react';
const InventoryContext = createContext();

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
};

export function InventoryProvider({ children }) {
  const [inventario, setInventario] = useState([]);
  const [loading, setLoading] = useState(false);

  // Obtener inventario (simplemente retorna el estado actual)
  const getInventario = () => {
    return inventario;
  };

  // Crear un nuevo item
  const createInventario = (item) => {
    const newItem = { ...item, _id: Date.now().toString() };
    setInventario((prev) => [...prev, newItem]);
    return newItem;
  };

  // Eliminar un item
  const eliminarItem = (id) => {
    const confirmar = window.confirm(
      '¿Estás seguro de que deseas eliminar este ítem?'
    );
    if (!confirmar) return;
    setInventario((prev) => prev.filter((i) => i._id !== id));
  };

  // Obtener un item por ID
  const getInventarioById = (id) => {
    return inventario.find((i) => i._id === id);
  };

  // Actualizar un item
  const actualizarItem = (id, item) => {
    setInventario((prev) =>
      prev.map((i) => (i._id === id ? { ...i, ...item } : i))
    );
    return inventario.find((i) => i._id === id);
  };

  return (
    <InventoryContext.Provider
      value={{
        inventario,
        loading,
        getInventario,
        createInventario,
        eliminarItem,
        getInventarioById,
        actualizarItem,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}
