type Props = {
  state: any;
  onRestart: () => void;
};

export default function ResultScreen({ state, onRestart }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-6">
      <h2 className="text-2xl font-bold mb-4">🌱 Game Over</h2>
      <p className="mb-6">Here are your final resources:</p>

      <div className="space-y-2 mb-6">
        <p>⚡ Energy: {state.resources.energy}</p>
        <p>💧 Water: {state.resources.water}</p>
        <p>🌫️ Pollution: {state.resources.pollution}</p>
      </div>

      <button
        onClick={onRestart}
        className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
      >
        Restart Game
      </button>
    </div>
  );
}
