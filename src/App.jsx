import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SendHorizontal } from "lucide-react";
import { useGlobal } from "./context/global-context";
import useOllamaHook from "./api/useOllamaHook";
import History from "./History";

// Esquema de validación con Zod
const messageSchema = z.object({
  text: z
    .string()
    .min(3, "El mensaje debe tener al menos 3 caracteres")
    .max(200, "El mensaje es demasiado largo"),
});

export default function App() {
  const hook = useGlobal(); // accede al estado global
  const ollamaHook = useOllamaHook(); // conecta con Ollama
  const [messages, setMessages] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(messageSchema),
  });

  const onSubmit = (data) => {
    const botMessageId = Date.now(); // id único basado en timestamp

    setMessages((prev) => [
        ...prev,
        { text: data.text, sender: "user" },
        { text: "", sender: "bot", id: botMessageId } // placeholder del bot
    ]);
    reset();
    ollamaHook.handleSubmit(data.text, botMessageId);
};

  // Actualiza el último mensaje del bot con los chunks de streaming
  useEffect(() => {
    if (!ollamaHook.response || !ollamaHook.currentId) return;

    setMessages((prevMessages) =>
        prevMessages.map((msg) =>
            msg.id === ollamaHook.currentId
                ? { ...msg, text: ollamaHook.response }
                : msg
        )
    );
}, [ollamaHook.response]);

  // Sincroniza el chat actual con el contexto global
  useEffect(() => {
    if (!messages.length) return;
    const event = { type: "@current_chat", payload: messages };
    hook.dispatch(event);
  }, [messages]);

  return (
     <div className="flex h-screen w-full">
        {/* Panel lateral izquierdo con historial */}
        <History />
        
        {/* Área principal del chat */}
        <div className="flex flex-col flex-1 bg-gray-900 text-white justify-end">
            {/* Área de mensajes */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 flex flex-col">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`px-4 py-2 rounded-lg ${
                            msg.sender === "user"
                                ? "bg-blue-600 self-end"
                                : "bg-gray-700 self-start mt-2"
                        }`}
                    >
                        {msg.text}
                        {ollamaHook.loading &&
                            msg.sender === "bot" &&
                            index === messages.length - 1 && (
                                <span className="ml-2 animate-pulse">...</span>
                            )}
                    </div>
                ))}
            </div>

            {/* Formulario de envío */}
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="p-4 flex flex-col bg-gray-800 space-y-2"
            >
                <div className="flex items-center">
                    <input
                        type="text"
                        placeholder="Escribe un mensaje..."
                        className="flex-1 p-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none"
                        {...register("text")}
                    />
                    <button type="submit" className="ml-2 p-2 bg-blue-600 rounded-lg">
                        <SendHorizontal size={20} />
                    </button>
                </div>
                {errors.text && (
                    <span className="text-red-400 text-sm">{errors.text.message}</span>
                )}
            </form>
        </div>
    </div>
);
}