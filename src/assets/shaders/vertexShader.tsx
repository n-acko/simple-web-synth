let vertexShader: string = `
    attribute vec2 coords;

    void main(){
        gl_Position = vec4(coords, 0.0, 0.0);
    }
`;
export { vertexShader };
