# First to pass: CSV column count

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/AKASHUKE/csv-column-count-first-pass/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/AKASHUKE/csv-column-count-first-pass/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Read UTF-8 CSV text and print the field count of every line, one integer per
line.

## Algorithm

One left-to-right scan per line, tracking whether the cursor is inside a
double-quoted section:

- `"` toggles the quoted state — except that inside a quoted section, a
  doubled `""` is one literal quote and the section stays open.
- A comma counts as a field separator only outside quotes.
- Field count is separators + 1, so an empty line counts as 1.

Line handling: a trailing newline ends the last line instead of adding an
extra empty one, interior empty lines are kept, and CRLF endings are
accepted (the `\r` is stripped).

Examples: `a,b,c` → 3, `"a,b",c` → 2, `"a""b",c` → 2, `a,"b,c",d` → 3,
empty line → 1, single field → 1.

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
the CSV is read from stdin and only the counts are printed.
