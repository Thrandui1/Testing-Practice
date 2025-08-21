import { calculator } from "./calculator";

test('add', () => {
    expect(calculator.add(1, 2)).toBe(3);
});

