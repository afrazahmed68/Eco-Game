import { useReducer, useState } from "react";
import StartScreen from "./components/StartScreen";
import GameScreen from "./components/GameScreen";
import ResultScreen from "./components/ResultScreen";
import reducer, { initialState } from "./logic/reducer";

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [screen, setScreen] = useState<"start" | "game" | "result">("start");

  const startGame = () => {
    setScreen("game");
  };

  const finishGame = () => {
    setScreen("result");
  };

  const restartGame = () => {
    dispatch({ type: "RESET" });
    setScreen("start");
  };

  return (
    <div className="font-sans min-h-screen bg-gray-100">
      {screen === "start" && <StartScreen onStart={startGame} />}
      {screen === "game" && (
        <GameScreen state={state} dispatch={dispatch} onFinish={finishGame} />
      )}
      {screen === "result" && (
        <ResultScreen state={state} onRestart={restartGame} />
      )}
    </div>
  );
}

export default App;
