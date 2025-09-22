type Props = {
  choice: any;
  onSelect: () => void;
};

export default function ChoiceCard({ choice, onSelect }: Props) {
  return (
    <button
      onClick={onSelect}
      className="p-4 border rounded-xl shadow hover:shadow-lg bg-white transition"
    >
      <p className="font-medium">{choice.text}</p>
    </button>
  );
}
