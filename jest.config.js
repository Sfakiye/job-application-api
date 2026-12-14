module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    transform: {
        "^.+\\.ts$": ["ts-jest", { tsconfig: { target: "ES2020", module: "commonjs", strict: true, esModuleInterop: true } }],
    },
};