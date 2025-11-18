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
    <div className="mx-auto p-4">
      <div className="w-full flex flex-row gap-2 justify-center">
        <button
          type="button"
          className="w-[220px] h-[440px] min-w-[220px] min-h-[440px] border-2 text-2xl border-dashed rounded-4xl hover:cursor-pointer"
          onClick={handleClick}
        >
          Add oscillator
        </button>
        <div className="flex flex-row gap-2 overflow-auto scroll-auto">
          {synthArray}
        </div>
      </div>
    </div>
  );
}
