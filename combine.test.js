const combineUsers = require('./index'); // Make sure your file is named index.js

test('merges two arrays and adds a date', () => {
    const result = combineUsers(['user1'], ['user2']);
    expect(result.users).toEqual(['user1', 'user2']);
    expect(result).toHaveProperty('merge_date');
});