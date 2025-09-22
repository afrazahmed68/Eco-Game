import ChoiceCard from "./ChoiceCard";
import ResourceBar from "./ResourceBar";
import ImpactModal from "./ImpactModal";
import ProgressBar from "./ProgressBar";
import scenarios from "../data/scenarios.json";

type Props = {
  state: any;
  dispatch: React.Dispatch<any>;
  onFinish: () => void;
};

export default function GameScreen({ state, dispatch, onFinish }: Props) {
  const currentScenario = scenarios[state.step];

  const handleChoice = (choice: any) => {
    dispatch({ type: "MAKE_CHOICE", payload: choice });
    if (state.step >= scenarios.length - 1) {
      onFinish();
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* ✅ Progress tracker */}
      <ProgressBar current={state.step} total={scenarios.length} />

      {/* ✅ Resources */}
      <ResourceBar resources={state.resources} />

      {/* ✅ Scenario */}
      <h2 className="text-xl font-bold mb-4">{currentScenario.question}</h2>

      {/* ✅ Choices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentScenario.choices.map((choice: any, idx: number) => (
          <ChoiceCard
            key={idx}
            choice={choice}
            onSelect={() => handleChoice(choice)}
          />
        ))}
      </div>

      {/* ✅ Show last choice impact */}
      <ImpactModal choice={state.lastChoice} />
    </div>
  );
}
