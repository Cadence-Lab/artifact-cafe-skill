# Operation reference

Use the MCP tool name in a chat. Use the CLI command in a shell.

## `get_guide`

Returns an agent skill guide or the HTML template. For an app, request the apps guide.

Commands: `artifact-cafe guide`.

MCP fields: `name`.

## `list_workspaces`

Returns the workspaces of the account and their folders.

Commands: `artifact-cafe workspaces`, `artifact-cafe folders`.

MCP fields: `workspace`.

## `create_folder`

Creates a folder in a workspace and returns it. Give workspaceId or the workspace handle.

Commands: `artifact-cafe folders create`.

MCP fields: `icon`, `name`, `visibility`, `workspace`, `workspaceId`.

## `search_artifacts`

Searches one workspace by its handle. With a query, returns matching sections in results. With no query, returns recent artifacts in artifacts.

Commands: `artifact-cafe search`, `artifact-cafe list`.

MCP fields: `artifact`, `folder`, `limit`, `q`, `workspace`.

## `read_artifact`

Returns an artifact outline, one section as Markdown, or one source file with its version.

Commands: `artifact-cafe read`.

MCP fields: `artifactId`, `draftId`, `lines`, `mode`, `path`, `section`, `sectionId`, `version`.

## `get_artifact`

Returns an artifact's versions, sharing state, expiration time, and review URL. Grant email addresses are masked.

Commands: `artifact-cafe info`.

MCP fields: `artifactId`.

## `move_artifact`

Move an artifact to a workspace or folder. A null folderId removes the artifact from its folder.

Commands: `artifact-cafe move`.

MCP fields: `artifactId`, `folder`, `folderId`, `workspaceId`.

## `diff_versions`

Compare source files in two published versions. Give a path for a unified text diff.

Commands: `artifact-cafe diff`.

MCP fields: `artifactId`, `from`, `path`, `to`.

## `browse`

Inspect a built draft or published version. Open the target, interact with element refs, then read the changes and findings.

Commands: `artifact-cafe browse open`, `artifact-cafe browse click`, `artifact-cafe browse fill`, `artifact-cafe browse press`, `artifact-cafe browse select`, `artifact-cafe browse hover`, `artifact-cafe browse scroll`, `artifact-cafe browse back`, `artifact-cafe browse width`, `artifact-cafe browse screenshot`, `artifact-cafe browse find`, `artifact-cafe browse console`, `artifact-cafe browse network`, `artifact-cafe browse explore`, `artifact-cafe browse close`.

MCP fields: `action`, `all`, `artifactId`, `data`, `direction`, `draftId`, `full`, `image`, `key`, `ref`, `screen`, `session`, `text`, `threadId`, `values`, `version`, `width`, `x`, `y`.

## `write_draft`

Write small app files or exact edits. Use baseRevision for retries. Set check to build the revision and inspect its findings and images.

Commands: `artifact-cafe draft write`.

MCP fields: `baseRevision`, `build`, `confirmShrink`, `delete`, `edits`, `files`, `rename`, `check`, `draftId`, `folderId`, `fromArtifact`, `look`, `screens`, `template`, `uploadLink`, `width`, `workspaceId`.

## `publish_version`

Publish the draft. A new draft creates an artifact. A bound draft creates its next version.

Commands: `artifact-cafe draft publish`.

MCP fields: `baseVersion`, `description`, `draftId`, `entryPath`, `expiresInSeconds`, `folderId`, `notes`, `revision`, `title`, `workspaceId`.

## `close_draft`

Close a draft that you will not publish. A closed draft frees its slot in the open-draft limit.

Commands: `artifact-cafe draft close`.

MCP fields: `draftId`.

## `preview_draft`

Create a private link to the current built draft revision. Later edits keep this link on the same revision.

Commands: `artifact-cafe draft preview`.

MCP fields: `draftId`, `revision`.

## `list_draft_comments`

List feedback on a draft. Each thread records the selected element and the revision that the reviewer saw.

Commands: `artifact-cafe draft comments`.

MCP fields: `before`, `draftId`, `offset`, `revision`.

## `update_draft_thread`

Resolve or reopen a comment thread on your draft.

Commands: `artifact-cafe draft thread`.

MCP fields: `action`, `draftId`, `threadId`.

## `list_comments`

Returns a page of comment threads with version numbers. Lists threads for one artifact or open threads on artifacts you manage. Filter with status, version, and since.

Commands: `artifact-cafe comments`.

MCP fields: `artifactId`, `limit`, `offset`, `since`, `status`, `version`.

## `read_comment_image`

Returns one image of a comment message with its stored type. The comment threads give the messageId and the imageIds of each message.

Commands: `artifact-cafe image`.

MCP fields: `imageId`, `messageId`.

## `write_comment`

Starts a thread, replies, edits or deletes your message, resolves, reopens, or acknowledges a thread. Returns the updated thread with its version number. To start, omit anchor for a page comment, use {"type":"page","page":"index.html"} for a page, or give quote for a text anchor.

Commands: `artifact-cafe comment`, `artifact-cafe reply`, `artifact-cafe edit`, `artifact-cafe delete`, `artifact-cafe resolve`, `artifact-cafe reopen`, `artifact-cafe ack`.

MCP fields: `action`, `anchor`, `artifactId`, `body`, `messageId`, `page`, `prefix`, `quote`, `resolve`, `suffix`, `threadId`, `version`.

## `set_agent_status`

Shows reviewers what the agent does on an artifact: listening, editing, or publishing. Returns how long the status stays visible.

Commands: `artifact-cafe status`.

MCP fields: `artifactId`, `state`.

## `share_artifact`

Changes the visibility, the review mode, or the password of an artifact. An MCP call applies a narrower change at once and returns an approval link for a wider change. An MCP call never sets the visibility public or takes a password.

Commands: `artifact-cafe review`, `artifact-cafe protect`, `artifact-cafe visibility`.

MCP fields: `artifactId`, `protection`, `reviewMode`, `visibility`.

## `invite_people`

Invites people by email to an artifact. An MCP call applies a narrower change at once and returns an approval link for a wider change. The CLI prints each invitation link once.

Commands: `artifact-cafe share`.

MCP fields: `artifactId`, `emails`, `list`.

## `unshare_artifact`

Revokes one grant or invitation by its grant ID or email address.

Commands: `artifact-cafe unshare`.

MCP fields: `artifactId`, `email`, `grantId`.

## `set_expiration`

Set or remove the deadline. An MCP call proposes the change for approval.

Commands: `artifact-cafe expiration`.

MCP fields: `artifactId`, `expiresAt`, `expiresIn`.

## `read_data`

Returns a page of records from a collection on an artifact you manage. A non-null nextCursor marks another page.

Commands: `artifact-cafe data ls`.

MCP fields: `artifactId`, `collection`, `cursor`, `limit`.

## `write_data`

Insert, update, or remove records in a collection. An MCP request to clear a collection returns an approval link.

Commands: `artifact-cafe data insert`, `artifact-cafe data update`, `artifact-cafe data remove`, `artifact-cafe data clear`.

MCP fields: `artifactId`, `collection`, `action`, `fields`, `record`, `recordId`, `records`.

## `export_data`

Export one collection as JSON or CSV. The download URL expires in ten minutes.

Commands: `artifact-cafe data export`.

MCP fields: `artifactId`, `collection`, `format`.

## `submit_feedback`

Emails the team about a missing function, an error, or an incorrect result. Returns only whether the report was sent. Do not send artifact content, comment text, or credentials.

Commands: `artifact-cafe feedback`.

MCP fields: `message`.

## `submit_arcade_listing`

Requests an Arcade listing for the current version of a public game without a password. An editor reviews the request before players can find the game. Set playtest to get a private test link instead. Use it only after the creator approves the listing. Send it to the Cafe API with the account API key of the manager. An MCP call gets 403.

Commands: none. Send `POST /api/v1/operations/arcade.submit` to the Cafe API.

MCP fields: `artifactId`, `controls`, `creator`, `description`, `genre`, `inputs`, `permission`, `players`, `playtest`, `title`.
