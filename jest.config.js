export default {
  testEnvironment: 'node',
  transform: {},
  setupFilesAfterEnv: ['<rootDir>/backend/_test_/setup.js'],
  testMatch: ['**/backend/_test_/**/*.test.js'],
};
