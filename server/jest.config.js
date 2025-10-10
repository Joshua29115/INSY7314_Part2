module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/test/**/*.test.js'],
  verbose: false,
  forceExit: true,
  testTimeout: 30000,
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['src/**/*.js', '!src/index.js'],
};
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
