import { useEffect, useId } from "react";

export default function TestPage() {
  const knobId = useId();
  const containerId = useId();
  const labelId = useId();

  let knob: HTMLElement;
  let container: HTMLElement;
  let label: HTMLLabelElement;

  let isMouseDown = false;
  let startX = 0;
  let position = 0;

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

    position = (((position + diffX) % 360) + 360) % 360;
    updateRotarySlider(position);
  };

  const wheelHandler = (event: WheelEvent) => {
    let diff = event.deltaY < 0 ? 10 : -10;

    position = (((position + diff) % 360) + 360) % 360;
    updateRotarySlider(position);
  };

  const updateRotarySlider = (position: number) => {
    let top = Math.round((Math.cos((position * Math.PI) / 180) * 90 - 90) * -1);
    let left = Math.floor(Math.sin((position * Math.PI) / 180) * 90 + 90);

    knob.style.top = String(top) + "px";
    knob.style.left = String(left) + "px";

    label.textContent = String(position);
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
    <div className="max-w-5xl mx-auto">
      <div
        id={containerId}
        className="w-[200px] h-[200px] relative flex justify-center"
      >
        <div className="size-full bg-gray-500 rounded-full">
          <div
            id={knobId}
            className="w-[20px] h-[20px] bg-blue-500 rounded-full border-black border-2 relative"
          ></div>
        </div>
        <label className="absolute self-center" id={labelId}>
          0
        </label>
      </div>
    </div>
  );
}
