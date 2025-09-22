type Props = {
  onStart: () => void;
};

export default function StartScreen({ onStart }: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-6">
      <h1 className="text-3xl font-bold mb-6">🌍 Eco Awareness Game</h1>
      <p className="text-gray-600 mb-8 max-w-md">
        Make choices to balance resources and protect the environment. Your
        decisions will shape the future of your city!
      </p>
      <button
        onClick={onStart}
        className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
      >
        Start Game
      </button>
    </div>
  );
}
