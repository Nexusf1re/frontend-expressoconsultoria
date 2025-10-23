export function TestComponent() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Frontend Funcionando! 🎉
        </h1>
        <p className="text-gray-600 mb-4">
          Se você está vendo esta mensagem, o frontend está carregando corretamente.
        </p>
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          <strong>Status:</strong> Frontend OK
        </div>
      </div>
    </div>
  );
}
