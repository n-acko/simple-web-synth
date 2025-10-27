import { useEffect } from "react";
import { useId } from "react";
import RotaryKnob from "./RotaryKnob";

export default function Synth({
  audioContext,
}: {
  audioContext: AudioContext;
}) {
  //const volumeFieldId = useId();
  const attackFieldId = useId();
  const decayFieldId = useId();
  const sustainFieldId = useId();
  const releaseFieldId = useId();
  const oscTypeFieldId = useId();
  //const detuneFineId = useId();

  let mainGainNode = audioContext.createGain();
  mainGainNode.connect(audioContext.destination);

  let detune = 0;
  function updateDetune(value: number) {
    detune = value;
  }

  let volume = 0.2;
  function updateVolume(value: number) {
    volume = value / 100;
    mainGainNode.gain.value = volume;
  }

  useEffect(() => {
    let noteFrequencyMap = new Map<string, number>();
    noteFrequencyMap.set("a", 27.5);
    noteFrequencyMap.set("ash", 29.13524);
    noteFrequencyMap.set("b", 30.86771);
    noteFrequencyMap.set("c", 32.7032);
    noteFrequencyMap.set("csh", 34.64783);
    noteFrequencyMap.set("d", 36.7081);
    noteFrequencyMap.set("dsh", 38.89087);
    noteFrequencyMap.set("e", 41.20344);
    noteFrequencyMap.set("f", 43.65353);
    noteFrequencyMap.set("fsh", 46.2493);
    noteFrequencyMap.set("g", 48.99943);
    noteFrequencyMap.set("gsh", 51.91309);

    let noteKeyMap = new Map<string, [string, number]>();
    noteKeyMap.set("z", ["a", 0]);
    noteKeyMap.set("s", ["ash", 0]);
    noteKeyMap.set("x", ["b", 0]);
    noteKeyMap.set("c", ["c", 0]);
    noteKeyMap.set("f", ["csh", 0]);
    noteKeyMap.set("v", ["d", 0]);
    noteKeyMap.set("g", ["dsh", 0]);
    noteKeyMap.set("b", ["e", 0]);
    noteKeyMap.set("n", ["f", 0]);
    noteKeyMap.set("j", ["fsh", 0]);
    noteKeyMap.set("m", ["g", 0]);
    noteKeyMap.set("k", ["gsh", 0]);
    noteKeyMap.set(",", ["a", 1]);
    noteKeyMap.set("l", ["ash", 1]);
    noteKeyMap.set(".", ["b", 1]);
    noteKeyMap.set("/", ["c", 1]);
    noteKeyMap.set("1", ["csh", 1]);
    noteKeyMap.set("q", ["d", 1]);
    noteKeyMap.set("2", ["dsh", 1]);
    noteKeyMap.set("w", ["e", 1]);
    noteKeyMap.set("e", ["f", 1]);
    noteKeyMap.set("4", ["fsh", 1]);
    noteKeyMap.set("r", ["g", 1]);
    noteKeyMap.set("5", ["gsh", 1]);
    noteKeyMap.set("t", ["a", 2]);
    noteKeyMap.set("6", ["ash", 2]);
    noteKeyMap.set("y", ["b", 2]);
    noteKeyMap.set("u", ["c", 2]);
    noteKeyMap.set("8", ["csh", 2]);
    noteKeyMap.set("i", ["d", 2]);
    noteKeyMap.set("9", ["dsh", 2]);
    noteKeyMap.set("o", ["e", 2]);
    noteKeyMap.set("p", ["f", 2]);
    noteKeyMap.set("-", ["fsh", 2]);
    noteKeyMap.set("[", ["g", 2]);
    noteKeyMap.set("=", ["gsh", 2]);
    noteKeyMap.set("]", ["a", 3]);

    let activeOscillatorMap = new Map<string, [OscillatorNode, GainNode]>();

    let level = 3;

    //const audioContext = new AudioContext();

    // const volumeControl = document.getElementById(
    //   volumeFieldId
    // ) as HTMLInputElement;
    // volumeControl.addEventListener("change", changeVolume);

    let attack = 0.5;
    let decay = 0.5;
    let sustain = 0.5;
    let release = 0.5;
    let waveform: OscillatorType = "sine";

    const adsrAttackControl = document.getElementById(
      attackFieldId
    ) as HTMLInputElement;
    adsrAttackControl.addEventListener("change", changeAdsrValues);

    const adsrDecayControl = document.getElementById(
      decayFieldId
    ) as HTMLInputElement;
    adsrDecayControl.addEventListener("change", changeAdsrValues);

    const adsrSustainControl = document.getElementById(
      sustainFieldId
    ) as HTMLInputElement;
    adsrSustainControl.addEventListener("change", changeAdsrValues);

    const adsrReleaseControl = document.getElementById(
      releaseFieldId
    ) as HTMLInputElement;
    adsrReleaseControl.addEventListener("change", changeAdsrValues);

    const oscWaveformSelect = document.getElementById(
      oscTypeFieldId
    ) as HTMLSelectElement;
    oscWaveformSelect.addEventListener("change", () => {
      switch (oscWaveformSelect.value) {
        case "sine":
          waveform = "sine";
          break;
        case "sawtooth":
          waveform = "sawtooth";
          break;
        case "square":
          waveform = "square";
          break;
        case "triangle":
          waveform = "triangle";
          break;
      }
    });

    // const detuneFine = document.getElementById(
    //   detuneFineId
    // ) as HTMLInputElement;
    // detuneFine.addEventListener("change", () => {
    //   detune = detuneFine.valueAsNumber;
    // });

    mainGainNode.gain.value = 0.2;

    function KeyDownEvent(event: KeyboardEvent) {
      event.preventDefault();
      if (activeOscillatorMap.has(event.key)) return;

      if (noteKeyMap.has(event.key)) {
        let oscillator = audioContext.createOscillator();
        oscillator.type = waveform;
        oscillator.detune.setValueAtTime(detune, audioContext.currentTime);

        let pair = noteKeyMap.get(event.key);
        if (pair === undefined) return;
        let [noteKey, keyMult] = pair;

        let freq = noteFrequencyMap.get(noteKey);
        if (freq === undefined) return;

        oscillator.frequency.setValueAtTime(
          2 ** (level + keyMult) * freq,
          audioContext.currentTime
        );

        let localGainNode = audioContext.createGain();
        let now = audioContext.currentTime;
        localGainNode.gain.setValueAtTime(0.0, now);
        localGainNode.gain.linearRampToValueAtTime(1.0, now + attack);
        localGainNode.gain.setTargetAtTime(sustain, now + attack, decay / 5);

        oscillator.connect(localGainNode);
        localGainNode.connect(mainGainNode);
        oscillator.start();
        activeOscillatorMap.set(event.key, [oscillator, localGainNode]);
      }
    }

    function KeyUpEvent(event: KeyboardEvent) {
      event.preventDefault();

      if (event.key === "Shift") {
        level = Math.min(level + 1, 6);
        return;
      }

      if (event.key === "Control") {
        level = Math.max(level - 1, 0);
        return;
      }

      if (activeOscillatorMap.has(event.key)) {
        let oscGainPair = activeOscillatorMap.get(event.key);
        if (oscGainPair === undefined) return;
        let [osc, gain] = oscGainPair;
        let currentGain = gain.gain.value;
        gain.gain.cancelScheduledValues(audioContext.currentTime);
        gain.gain.setValueAtTime(currentGain, audioContext.currentTime);
        gain.gain.linearRampToValueAtTime(
          0.0,
          audioContext.currentTime + release
        );
        activeOscillatorMap.delete(event.key);
        setInterval(() => {
          osc.stop();
        }, release * 1000);
      }
    }

    // function changeVolume() {
    //   mainGainNode.gain.value = volume;
    // }

    function changeAdsrValues() {
      attack = adsrAttackControl.valueAsNumber;
      decay = adsrDecayControl.valueAsNumber;
      sustain = adsrSustainControl.valueAsNumber;
      release = adsrReleaseControl.valueAsNumber;
    }

    addEventListener("keydown", KeyDownEvent);

    addEventListener("keyup", KeyUpEvent);

    return () => {
      removeEventListener("keydown", KeyDownEvent);
      removeEventListener("keyup", KeyUpEvent);
      activeOscillatorMap.forEach((oscGainPair) => {
        oscGainPair[0].stop();
      });
    };
  });

  let centerItemName: string = "flex flex-col items-center";

  return (
    <div className="border rounded-2xl p-2 bg-blue-300 flex flex-col">
      {/* <div className={centerItemName}>
        <label htmlFor={volumeFieldId}>Volume</label>
        <input
          type="range"
          min={0.0}
          max={1.0}
          step={0.02}
          defaultValue={0.1}
          id={volumeFieldId}
        />
      </div> */}
      <div className="w-[90px] h-[90px]">
        <RotaryKnob
          boxSize={90}
          name="Volume"
          range={{ min: 0, max: 100, defValue: 20 }}
          updateValue={updateVolume}
        />
      </div>
      <div className={centerItemName}>
        <span>Attack</span>
        <input
          type="range"
          min={0.0}
          max={1.0}
          step={0.01}
          defaultValue={0.5}
          id={attackFieldId}
        />
      </div>
      <div className={centerItemName}>
        <span>Decay</span>
        <input
          type="range"
          min={0.0}
          max={1.0}
          step={0.01}
          defaultValue={0.5}
          id={decayFieldId}
        />
      </div>
      <div className={centerItemName}>
        <span>Sustain</span>
        <input
          type="range"
          min={0.0}
          max={1.0}
          step={0.01}
          defaultValue={0.5}
          id={sustainFieldId}
        />
      </div>
      <div className={centerItemName}>
        <span>Release</span>
        <input
          type="range"
          min={0.0}
          max={1.0}
          step={0.01}
          defaultValue={0.5}
          id={releaseFieldId}
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor={oscTypeFieldId} className="mx-auto">
          Oscillator type
        </label>
        <select
          name="waveform"
          id={oscTypeFieldId}
          className="border"
          defaultValue="sine"
        >
          <option value="sine">Sine</option>
          <option value="sawtooth">Sawtooth</option>
          <option value="square">Square</option>
          <option value="triangle">Triangle</option>
        </select>
      </div>
      {/* <div className={centerItemName}>
        <label htmlFor={detuneFineId}>Detune fine</label>
        <input
          type="range"
          min={-100}
          max={100}
          step={5}
          defaultValue={0}
          id={detuneFineId}
        />
      </div> */}
      <div className="w-[90px] h-[90px]">
        <RotaryKnob
          boxSize={90}
          name="Detune fine"
          updateValue={updateDetune}
          range={{ min: -100, max: 100, defValue: 0 }}
        />
      </div>
    </div>
  );
}
