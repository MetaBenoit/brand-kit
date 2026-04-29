# Changesets

This folder is managed by [@changesets/cli](https://github.com/changesets/changesets).

To add a release note for a change, run from the repo root:

```bash
pnpm changeset
# or: npx changeset
```

You'll be prompted for the kind of change (patch/minor/major) and a one-line note.
A markdown file is added here. On merge to `main`, the release workflow opens a
"Version Packages" PR that bumps versions and writes the CHANGELOG. Merging that
PR publishes to npm.
