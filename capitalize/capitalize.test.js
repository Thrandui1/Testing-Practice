import { capitalize } from './capitalize';

test('make first latter capitalize', () => {
    expect(capitalize('hello')).toBe('Hello');
})