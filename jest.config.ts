import { S3Client } from "@aws-sdk/client-s3";

export default {
    testEnvironment: "miniflare",
    testEnvironmentOptions: {
        bindings: { R2_BUCKET: "TESTBUCKET", S3_CLIENT: S3Client },
        kvNamespaces: ["DOGSTUFF"],
        // Don't resolve "browser" builds; the new AWS SDK maps those to ESM-only files
        customExportConditions: ["worker", "node", "require", "default"],
    },
    collectCoverageFrom: [
        "src/**/*.{js,jsx,ts,tsx}",
        "!<rootDir>/node_modules/"
    ],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
        "^(\\.{1,2}/.*)\\.js$": "$1",
        "^uuid$": "uuid"
    },
    preset: "ts-jest/presets/default-esm",
    globals: {
        "ts-jest": {
            tsconfig: "test/tsconfig.json",
            useESM: true,
        },
    },
};