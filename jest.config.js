module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    setupFilesAfterEnv: ["<rootDir>/test/jest.setup.ts"],
    collectCoverageFrom: ["src/**/*.ts", "!src/server.ts", "!src/types/**"],
    transform: {
        "^.+\\.ts$": [
            "ts-jest",
            {
                tsconfig: {
                    target: "ES2020",
                    module: "commonjs",
                    strict: true,
                    esModuleInterop: true,
                    types: ["jest", "node"],
                },
            },
        ],
    },
};