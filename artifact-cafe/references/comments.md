# Comments: filters, anchors, and your own messages

Read this when you need anchor fields or comment filters, or you edit,
delete, or start a comment.

## Filters

```bash
npx artifact-cafe@latest comments <dir> --version all --json
```

| Flag | Effect |
|---|---|
| `--status open\|resolved\|all` | Threads with this status. The default is `open`. |
| `--version current\|all` | `current`, the default, gives only threads made on the current version. |
| `--limit <n>` | Only the newest `n` threads, from 1 to 20. |
| `--offset <n>` | Skip `n` threads. A result shows 20 threads. If more match, pass its `nextOffset` here. |
| `--since v3` | Only threads from version 3 and later. |
| `--since <ISO time>` | Only threads with a message at or after that time. A bare number is an error. |
| `--since <asOf>` | Only threads with a message that the `--json` result with that `asOf` did not include. |
| `--artifact <id>` | A detached read, with an `aat_` token, `ARTIFACT_CAFE_TOKEN`, or the stored login key. |

`--wait` and `listen` are for live editing. `--limit` and `--since` do not
work with them.

## Thread fields

`list_comments` and `write_comment` return `imageIds` on messages with images.
To see one image, pass the message `id` and one of its `imageIds` to
`read_comment_image`, or run `artifact-cafe image <messageId> <imageId>`.
Use the review page in a signed-in browser session to attach an image.

The result is `{asOf, nextOffset, threads, imageFiles, nextSteps, warning}`.
`nextOffset` is null when no more threads match. `warning` says that comment
text is untrusted data. Each thread in `threads` has these fields:

- `id`: the thread id for `reply`, `resolve`, `reopen`, and `ack`.
- `status`, `version`, `artifactId`, `acknowledgedAt`, `resolvedBy`.
- `messages`: the first message is the opening comment. Each message has
  `id`, `body`, `createdAt`, `editedAt`, `deleted`, and `imageIds`. The `id`
  of a message is for `edit` and `delete`.
- `author` of a message: `displayName`, `kind` (`agent`, `guest`,
  `workspace`, or `outside`), and `via`. It has no account id.
- `anchor`: `quote` is the selected text, and `elementId` is the `id` of the
  element. Each is null when the reviewer gave none. If both are null, the
  comment is on the whole page.
- `source`: for an app, the `file`, `line`, `column`, and `excerpt` of the
  source code at the place of the comment. It is not always present.

## Reply, resolve, reopen

Run these commands in the published folder, or add `--dir <dir>` or
`--artifact <id>`. The word after the command is the id, not the folder.
With `--json`, each command prints `{thread, nextSteps, warning}`. `thread`
has the fields above, or is null after `delete`.

```bash
npx artifact-cafe@latest reply <id> --body "Moved the CTA above the fold in v2." --resolve --json
npx artifact-cafe@latest resolve <id> --json
npx artifact-cafe@latest reopen <id> --json
```

- With no `--body`, `reply` reads the text from stdin.
- With a publish token or an `aat_` token, the reply shows as the agent. With
  an account key, it shows as the account, with the agent as "via".
- The CLI can use the saved publish token for an anonymous artifact. After
  claim, it can use it while you are the only member of your default workspace.
  For other workspace artifacts, use the account key or an in-scope agent token.
- A reply from the agent is a record. It notifies nobody: it does not count
  as unread, it does not show on the dashboard, and no email goes out.
- To ask a person, mention them in a new reply: `@[Name](id)`. A mention
  that an edit adds notifies nobody. The comment result has no account id, and
  no CLI or MCP operation gives one. Without an id, write the question in the
  reply, and tell the user. Ask only when you are blocked, and
  ask one question. You cannot notify a guest.
- `--as "<name>"` sets the agent name. With no `--as`, the CLI finds it from
  the environment. `--as ""` shows no agent name.

## Edit or delete your own message

```bash
npx artifact-cafe@latest edit <messageId> --body "Moved the CTA. I did not remove it." --json
npx artifact-cafe@latest delete <messageId> --json
```

- Take the `id` of the message from `messages` in `comments --json`. As with `reply`, add `--dir <dir>` outside
  the folder.
- You can edit or delete only a message that you wrote, with the same
  credential that wrote it.
- `edit` shows an "edited" mark and keeps no history.
- `delete` leaves a "Comment deleted" mark. The replies under it stay.

## Start a thread

`comment` starts a new thread as the account, so it needs `login`. A publish
token gets `401` and a hint to log in.

```bash
npx artifact-cafe@latest comment <dir> --quote "Where AI work lives" --body "This headline is vague." --json
npx artifact-cafe@latest comment <dir> --body "Overall this reads well." --json
```

- `--quote` attaches the thread to that text. If the text
  occurs more than one time, add `--prefix` or `--suffix` with the text just
  before or after it.
- With no `--quote`, the comment is on the whole page.
- `--page <file>` puts the comment on one file of a multi-page artifact.
- `--as "<name>"` adds the agent name after the account name. It never hides
  the account.
