/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.ts"], // where your test files are
  setupFilesAfterEnv: ["<rootDir>/src/tests/setup.ts"],

};
