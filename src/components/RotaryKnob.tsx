import { useEffect, useId } from "react";

export default function RotaryKnob({
  boxSize,
  name,
  updateValue,
  range,
}: {
  boxSize: number;
  name: string;
  updateValue: (value: number) => void;
  range: { min: number; max: number; defValue: number };
}) {
  const knobId = useId();
  const containerId = useId();
  const labelId = useId();

  let knob: HTMLElement;
  let container: HTMLElement;
  let label: HTMLLabelElement;

  let isMouseDown = false;
  let startX = 0;
  let position = range.defValue;
  let startOffset = range.min + range.max;
  let knobSize = boxSize / 8;

  const clickHandler = (event: MouseEvent) => {
    event.preventDefault();
    isMouseDown = true;
    startX = event.screenX;
    document.body.addEventListener("mousemove", handleUpdate);
    document.body.addEventListener("mouseup", mouseUpHandler);
  };

  const mouseUpHandler = () => {
    isMouseDown = false;
    document.body.removeEventListener("mousemove", handleUpdate);
    document.body.removeEventListener("mouseup", mouseUpHandler);
  };

  const handleUpdate = (event: MouseEvent) => {
    if (!isMouseDown) return;

    let currentX = event.screenX;
    let diffX = currentX - startX;
    startX = currentX;

    position = position + diffX;
    position = Math.min(Math.max(position, range.min), range.max);
    updateRotarySlider(position);
  };

  const wheelHandler = (event: WheelEvent) => {
    event.preventDefault();
    let multiplier = event.ctrlKey ? 1 : 10;
    let diff = event.deltaY < 0 ? multiplier : -multiplier;

    position = position + diff;
    position = Math.min(Math.max(position, range.min), range.max);
    updateRotarySlider(position);
  };

  const updateRotarySlider = (position: number) => {
    let offset = (boxSize - knobSize) / 2;

    let finalPosition = position + startOffset;
    let fullRange = range.max - range.min;
    let top = Math.round(
      (Math.cos((finalPosition * Math.PI) / ((fullRange / 4) * 3)) * offset -
        offset) *
        -1
    );
    let left = Math.floor(
      Math.sin((finalPosition * Math.PI) / ((fullRange / 4) * 3)) * offset +
        offset
    );

    knob.style.top = String(top) + "px";
    knob.style.left = String(left) + "px";

    label.textContent = String(position);
    updateValue(position);
  };

  useEffect(() => {
    knob = document.getElementById(knobId) as HTMLElement;
    if (!knob) throw new Error("knob");

    container = document.getElementById(containerId) as HTMLElement;
    if (!container) throw new Error("container");

    label = document.getElementById(labelId) as HTMLLabelElement;
    if (!label) throw new Error("label");

    updateRotarySlider(position);
    label.textContent = String(position);

    container.addEventListener("mousedown", clickHandler);
    container.addEventListener("wheel", wheelHandler);

    return () => {
      container.removeEventListener("mousedown", clickHandler);
      container.removeEventListener("wheel", wheelHandler);
    };
  });

  return (
    <div
      id={containerId}
      className="w-full h-full relative flex justify-center"
    >
      <div className="size-full bg-gray-500 rounded-full">
        <div
          id={knobId}
          className="w-1/8 h-1/8 bg-blue-500 rounded-full border-black border-1 relative"
        ></div>
      </div>
      <label className="absolute self-center" id={labelId}>
        0
      </label>
      <div className="absolute w-full h-1/5 bottom-0 flex items-center justify-center bg-white">
        {name}
      </div>
    </div>
  );
}
