import '@testing-library/jest-native/extend-expect';

// Mock native modules commonly used
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
global.fetch = global.fetch || require('node-fetch'); // optional for fetch mocking

// optional: silence console warnings in tests
const originalWarn = console.warn;
beforeAll(() => {
  console.warn = (...args: any[]) => {
    // filter known warnings if you want; otherwise forward
    // originalWarn(...args);
  };
});
afterAll(() => {
  console.warn = originalWarn;
});
