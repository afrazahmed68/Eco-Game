type Props = {
  choice: any;
};

export default function ImpactModal({ choice }: Props) {
  if (!choice) return null;

  return (
    <div className="mt-6 p-4 border rounded bg-green-50 text-green-800">
      <p>
        <strong>Impact:</strong> {choice.impact}
      </p>
    </div>
  );
}
