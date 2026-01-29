describe('Example test suite', () => {
  test('should pass', () => {
    console.log('Test log: passing test');
    expect(true).toBe(true);
  });

  test('should fail', () => {
    console.log('Test log: failing test');
    expect(false).toBe(true);
  });
});
