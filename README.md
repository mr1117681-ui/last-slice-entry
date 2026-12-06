# Last Slice, One Line

make.fun bounty entry: `u-adzinsyariif-last-slice-one-line-12be72c5`.

A tiny Node program that writes one line — spoken in the voice of the
last slice of pizza left in the box that nobody took — to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

The line is 115 characters, inside the bounty gate of 1–140 characters.
It is deterministic and uses no network and no wall clock at runtime.
The entry text itself is defined only in `main.ts`.

## Run

```sh
node main.ts
```

(Typescript entrypoint; run with a Node version that strips types, or
via the make.fun kit's runner.)

## Check

```sh
node cli/makefun.mjs check
```

from the unpacked kit directory for this competition.
