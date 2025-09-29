import Synth from "../components/Synth";

export default function SynthPage() {
  //useEffect(AudioInit);
  const audioContext = new AudioContext();

  return (
    <div className="max-w-5xl mx-auto flex flex-row">
      <Synth audioContext={audioContext} type="sawtooth" />
      <Synth audioContext={audioContext} type="square" />
    </div>
  );
}
