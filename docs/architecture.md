# Architecture

SkillPort has three parts:

1. `src/manifest.js` normalizes and validates `skillport.json`.
2. `src/targets.js` contains renderers for each output target.
3. `src/compiler.js` writes generated files into an output directory.

The compiler is dependency-free on purpose. Agent instruction formats change quickly, so target renderers should stay small and easy to audit.

## Adding A Target

1. Add a key to `TARGETS` in `src/targets.js`.
2. Give it a label, output path, and render function.
3. Add the target name to an example manifest.
4. Add or update tests in `test/compiler.test.js`.

## Compatibility Principle

SkillPort does not pretend there is one official standard. It gives maintainers a practical manifest and repeatable outputs so skills can be reviewed, diffed, tested, and improved across agents.
