import * as migration_20261216_172235_init from './20261216_172235_init';
import * as migration_20261222_203706_tech_stack_options from './20261222_203706_tech_stack_options';

export const migrations = [
  {
    up: migration_20261216_172235_init.up,
    down: migration_20261216_172235_init.down,
    name: '20261216_172235_init',
  },
  {
    up: migration_20261222_203706_tech_stack_options.up,
    down: migration_20261222_203706_tech_stack_options.down,
    name: '20261222_203706_tech_stack_options'
  },
];
