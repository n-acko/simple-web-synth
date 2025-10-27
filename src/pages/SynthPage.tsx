import { useState } from "react";
import Synth from "../components/Synth";

export default function SynthPage() {
  //useEffect(AudioInit);
  const audioContext = new AudioContext();
  const [synthList, setSynthList] = useState([
    <Synth audioContext={audioContext} key={0} />,
  ]);

  const handleClick = () => {
    setSynthList(
      synthList.concat(
        <Synth audioContext={audioContext} key={synthList.length} />
      )
    );
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-row">
      <button
        type="button"
        className="border-1 hover:cursor-pointer"
        onClick={handleClick}
      >
        Hello
      </button>
      {synthList}
    </div>
  );
}
