import { useEffect } from "react";

import { vertexShader } from "../assets/shaders/vertexShader";
import { fragmentShader } from "../assets/shaders/fragmentShader";

export default function WebGLPage() {
  useEffect(WebGLInit);

  return <canvas className="max-w-5xl mx-auto size-full" id="webgl"></canvas>;
}

function WebGLInit() {
  let canvas = document.getElementById("webgl") as HTMLCanvasElement;
  if (canvas === null) throw new Error("no canvas");

  let gl = canvas.getContext("webgl");
  if (gl === null) throw new Error("no context");

  let vertShader = createShader(gl, gl.VERTEX_SHADER, vertexShader);
  let fragShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);

  let program = createProgram(gl, vertShader, fragShader);

  gl.useProgram(program);

  gl.clearColor(1.0, 0.3, 0.1, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);
}

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  let shader = gl.createShader(type);
  if (shader === null) throw new Error("cant create shader");

  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertexShader: WebGLShader,
  fragmentShader: WebGLShader
) {
  let program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  return program;
}
