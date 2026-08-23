import { useForm } from 'react-hook-form';

function App() {
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = (data) => {
        console.log(data);
        reset();
    };

    return (
        <div className="bg-gray-900 min-h-screen flex flex-col items-center justify-end pb-8">
            <h1 className="text-white text-3xl font-bold mb-8">ChatGPT Clone</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 w-full max-w-2xl px-4">
                <input
                    {...register('message', { required: true })}
                    placeholder="Escribe un mensaje..."
                    className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-2 outline-none"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Enviar
                </button>
            </form>
        </div>
    );
}

export default App;