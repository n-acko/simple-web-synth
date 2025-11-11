import { useRef, useState, type JSX } from "react";
import Synth from "../components/Synth";

export default function SynthPage() {
  const audioContext = new AudioContext();
  const [synthArray, setSynthArray] = useState<JSX.Element[]>([]);
  let counter = useRef(0);

  const handleClick = () => {
    let newKey = counter.current++;

    setSynthArray((oldVal) =>
      oldVal.concat(
        <Synth
          audioContext={audioContext}
          uniqueKey={newKey}
          removeSynth={removeSynth}
          key={newKey}
        />
      )
    );
  };

  function removeSynth(key: number) {
    setSynthArray((oldVal) =>
      oldVal.filter((item) => item.key !== String(key))
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-4">
      <div className="w-full flex flex-row gap-2 justify-center scroll-auto overflow-auto">
        <button
          type="button"
          className="w-[220px] h-[440px] border-2 text-2xl border-dashed rounded-4xl hover:cursor-pointer"
          onClick={handleClick}
        >
          Add oscillator
        </button>
        {synthArray}
      </div>
    </div>
  );
}
