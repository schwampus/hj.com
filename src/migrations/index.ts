import * as migration_20261216_172235_init from './20261216_172235_init';

export const migrations = [
  {
    up: migration_20261216_172235_init.up,
    down: migration_20261216_172235_init.down,
    name: '20261216_172235_init'
  },
];
