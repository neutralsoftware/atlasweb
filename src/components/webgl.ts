export function createShader(
    gl: WebGL2RenderingContext,
    type: number,
    source: string,
) {
    const shader = gl.createShader(type);

    if (!shader) throw new Error("Could not create shader");

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const error = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);

        throw new Error(error ?? "Shader compilation failed");
    }

    return shader;
}

export function createProgram(
    gl: WebGL2RenderingContext,
    vertexShader: WebGLShader,
    fragmentShader: WebGLShader,
) {
    const program = gl.createProgram();

    if (!program) throw new Error("Could not create program");

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);

    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(
            gl.getProgramInfoLog(program) ?? "Program linking failed",
        );
    }

    return program;
}
