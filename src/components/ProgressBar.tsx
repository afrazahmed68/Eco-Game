type Props = {
  current: number;
  total: number;
};

export default function ProgressBar({ current, total }: Props) {
  const percentage = Math.round(((current + 1) / total) * 100);

  return (
    <div className="w-full mb-6">
      <div className="w-full bg-gray-300 rounded-full h-4">
        <div
          className="bg-green-600 h-4 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-sm mt-1 text-gray-600 text-right">
        Step {current + 1} of {total}
      </p>
    </div>
  );
}
