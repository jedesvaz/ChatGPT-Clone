import * as React from "react";

// Crea el contexto global — es el "contenedor" que compartirá datos entre componentes
const GlobalContext = React.createContext();

// Estado inicial de la aplicación
const storage = {
  messages: [],    // historial de conversaciones guardadas
  currentChat: [], // chat actual en curso
};

// Reducer que maneja las acciones del estado global
function globalReducer(state, action) {
  switch (action.type) {
    
    // Guarda el chat actual en localStorage y lo agrega al historial
    case "@save_history": {
      if (!state.currentChat?.length) return state;
      const prev = localStorage.getItem("history");
      const messages = prev ? JSON.parse(prev) : [];
      const newChat = {
        title: state.currentChat[0].text, // primer mensaje como título
        content: state.currentChat
      };
      localStorage.setItem("history", JSON.stringify([...messages, newChat]));
      state.currentChat = [];
      return state;
    }

    // Carga todos los mensajes guardados en localStorage
    case "@load_messages": {
      const history = localStorage.getItem("history");
      if (!history) {
        return { messages: [], ...state };
      }
      state.messages = JSON.parse(history);
      return { ...state };
    }

    // Actualiza el chat actual con los mensajes más recientes
    case "@current_chat": {
      state.currentChat = action.payload;
      return { ...state };
    }

    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
}

// Provider — envuelve la app y da acceso al estado global a todos los componentes
function GlobalProvider({ children }) {
  const [state, dispatch] = React.useReducer(globalReducer, storage);
  const value = { state, dispatch };
  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}

// Custom hook — simplifica el acceso al contexto desde cualquier componente
function useGlobal() {
  const context = React.useContext(GlobalContext);
  if (context === undefined) {
    throw new Error("useGlobal must be used within a GlobalProvider");
  }
  return context;
}

export { GlobalProvider, useGlobal };