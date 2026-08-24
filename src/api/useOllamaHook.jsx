import { useState } from 'react';

function useOllamaHook() {
  const [response, setResponse] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const handleSubmit = async (_prompt, _id) => {
    setCurrentId(_id); // guarda el id del mensaje que se está generando
    console.log('handleSubmit called with prompt:', _prompt);
    setLoading(true);
    setResponse('');
    setError(null);

    try {
      // Hace fetch a Ollama que corre localmente en el puerto 11434
      const res = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-r1:1.5b',
          prompt: _prompt,
          max_tokens: 500,
          stream: true, // recibe la respuesta por pedazos en tiempo real
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error('Respuesta inválida');
      }

      // Lee la respuesta en streaming — pedazo por pedazo
      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Procesa líneas completas
        const lines = buffer.split('\n');
        buffer = lines.pop(); // la última línea puede estar incompleta

        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const parsed = JSON.parse(line);
            if (parsed.done) {
              console.log('FIN DE GENERACIÓN');
              return;
            }
            // Acumula la respuesta pedazo por pedazo
            if (parsed.response) {
              setResponse((prev) => prev + parsed.response);
            }
          } catch (err) {
            console.warn('Error parseando línea JSON', err, line);
          }
        }
      }
    } catch (err) {
      console.error('Error en streaming:', err);
      setError(err.message || 'Error en streaming');
    } finally {
      setLoading(false);
    }
  };

  return { handleSubmit, response, error, loading, currentId  };
}

export default useOllamaHook;