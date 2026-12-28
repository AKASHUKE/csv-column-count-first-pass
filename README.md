# First to pass: CSV column count

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/AKASHUKE/csv-column-count-first-pass/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/AKASHUKE/csv-column-count-first-pass/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Read UTF-8 CSV text and print the field count of every line, one integer per
line, in input order.

## Algorithm

A single left-to-right scan per line, tracking only whether the cursor is
currently inside a double-quoted section:

- A `"` toggles the quoted state — with one exception: inside a quoted
  section, a doubled `""` is a single literal quote character, so both
  characters are consumed and the section stays open.
- A comma is a field separator only when it appears outside quotes; commas
  inside a quoted section are data, not delimiters.
- The field count is therefore separators + 1, which also means an empty
  line counts as 1 (one empty field), not 0.

Line handling: a trailing newline terminates the last line instead of adding
a phantom empty one, interior empty lines are preserved, and CRLF endings
are accepted (the trailing `\r` is stripped before counting).

Worked examples: `a,b,c` → 3, `"a,b",c` → 2, `"a""b",c` → 2,
`a,"b,c",d` → 3, empty line → 1, a lone field with no comma → 1.

## Run

```sh
printf 'a,b,c\n"a,b",c\n' | node main.ts
# 3
# 2
```

Dual-channel I/O: if `$MAKEFUN_INPUT_DIR` (default `/input`) contains a
regular file (`.in` preferred), the CSV is read from it and the counts are
written to `$MAKEFUN_OUTPUT_DIR` (default `/output`) as `entry.txt`,
`output.txt` and a same-named `.out`, and also printed to stdout. Otherwise
the CSV is read from stdin and only the counts are printed. Empty input
produces no output lines at all, which is distinct from one empty line.
