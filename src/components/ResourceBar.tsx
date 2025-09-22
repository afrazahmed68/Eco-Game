type Props = {
  resources: {
    energy: number;
    water: number;
    pollution: number;
  };
};

export default function ResourceBar({ resources }: Props) {
  return (
    <div className="flex justify-around mb-6">
      <span>⚡ Energy: {resources.energy}</span>
      <span>💧 Water: {resources.water}</span>
      <span>🌫️ Pollution: {resources.pollution}</span>
    </div>
  );
}
