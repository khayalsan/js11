import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterUsers } from '../js/filter.js';
const users = [{ name: 'Alice' }, { name: 'Bob' }];
test('empty query', () => assert.deepEqual(filterUsers(users, ''), users));
test('partial match', () => assert.deepEqual(filterUsers(users, 'lic'), [users[0]]));
test('case insensitive', () => assert.deepEqual(filterUsers(users, 'BOB'), [users[1]]));
test('no match', () => assert.deepEqual(filterUsers(users, 'xyz'), []));
