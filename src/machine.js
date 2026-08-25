// A tiny stack machine. This machine exists nowhere but here: its rules are
// in test/machine.test.js, not in anyone's memory.

const MAX_STEPS = 200;

export function run(program) {
  const instructions = parse(program);
  const stack = [];
  let pc = 0; // 0-based index into instructions
  let steps = 0;
  let lastExecuted = null; // never AGAIN itself

  while (true) {
    if (steps >= MAX_STEPS) {
      throw new Error(`program did not halt within ${MAX_STEPS} steps`);
    }
    if (pc >= instructions.length) {
      throw new Error('ran off the end of the program without HALT');
    }

    const ins = instructions[pc];

    if (ins.op === 'AGAIN') {
      if (lastExecuted === null) {
        throw new Error('AGAIN has no previously executed instruction to repeat');
      }
      steps += 1; // executing AGAIN is a step
      if (steps >= MAX_STEPS) {
        throw new Error(`program did not halt within ${MAX_STEPS} steps`);
      }
      steps += 1; // the re-run is another executed instruction
      const result = execute(lastExecuted, stack);
      if (result === 'halt') return stack[stack.length - 1];
      // AGAIN continues at the next instruction after itself; it never
      // becomes "last executed".
      pc += 1;
      continue;
    }

    steps += 1;
    const result = execute(ins, stack);
    if (result === 'halt') return stack[stack.length - 1];
    if (result === 'jump') {
      pc = ins.target - 1; // targets are 1-based
    } else {
      pc += 1;
    }
    lastExecuted = ins;
  }
}

function execute(ins, stack) {
  switch (ins.op) {
    case 'PUSH':
      stack.push(ins.value);
      return 'next';
    case 'ADD': {
      if (stack.length < 2) throw new Error('ADD needs two values on the stack');
      const b = stack.pop();
      const a = stack.pop();
      stack.push(a + b);
      return 'next';
    }
    case 'DUP': {
      if (stack.length < 1) throw new Error('DUP needs a value on the stack');
      stack.push(stack[stack.length - 1]);
      return 'next';
    }
    case 'JZ': {
      if (stack.length < 1) throw new Error('JZ needs a value on the stack');
      const value = stack.pop();
      return value === 0 ? 'jump' : 'next';
    }
    case 'HALT': {
      if (stack.length < 1) throw new Error('HALT needs a value on the stack');
      return 'halt';
    }
    default:
      throw new Error(`unknown instruction: ${ins.op}`);
  }
}

function parse(program) {
  if (typeof program !== 'string') {
    throw new Error('a program must be a string');
  }

  const instructions = [];
  for (const raw of program.split('\n')) {
    const line = raw;
    if (line === '' || line.startsWith('#')) continue; // blank or comment
    instructions.push(parseInstruction(line));
  }

  if (instructions.length === 0) {
    throw new Error('a program must contain at least one instruction');
  }

  for (const ins of instructions) {
    if (ins.op === 'JZ' && (ins.target < 1 || ins.target > instructions.length)) {
      throw new Error(`JZ target ${ins.target} is outside the program`);
    }
  }

  return instructions;
}

function parseInstruction(line) {
  const parts = line.split(' ');
  const op = parts[0];
  const args = parts.slice(1);

  switch (op) {
    case 'PUSH':
      if (args.length !== 1) throw new Error('PUSH takes exactly one argument');
      return { op: 'PUSH', value: parseInteger(args[0]) };
    case 'ADD':
      if (args.length !== 0) throw new Error('ADD takes no argument');
      return { op: 'ADD' };
    case 'DUP':
      if (args.length !== 0) throw new Error('DUP takes no argument');
      return { op: 'DUP' };
    case 'JZ':
      if (args.length !== 1) throw new Error('JZ takes exactly one argument');
      return { op: 'JZ', target: parseInteger(args[0]) };
    case 'AGAIN':
      if (args.length !== 0) throw new Error('AGAIN takes no argument');
      return { op: 'AGAIN' };
    case 'HALT':
      if (args.length !== 0) throw new Error('HALT takes no argument');
      return { op: 'HALT' };
    default:
      throw new Error(`unknown instruction: ${op}`);
  }
}

function parseInteger(token) {
  if (!/^-?\d+$/.test(token)) {
    throw new Error(`not an integer: ${token}`);
  }
  return Number(token);
}
