import { reverseString } from "./reverseString";

test('line in reverse', () => {
    expect(reverseString('hello')).toBe('olleh');
})