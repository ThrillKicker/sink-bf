#!/usr/bin/env bash
# Looks for a newer version from the app's author and, if there is one, pushes it as a branch.
# Run by .github/workflows/check-for-update.yml. It never runs any of the author's code.
#
# UPSTREAM      the author's repository, such as miantiao-me/Sink
# FOLLOW        "releases" (newest vX.Y.Z tag) or "main" (newest commit)
# MIGRATIONS    folder that holds the database changes
# NOTES         file to write the update's description to
# GITHUB_OUTPUT gets found, version and branch
#
# .github/upstream-version holds the author's version this repo is on: a name, a space, and the commit.
set -euo pipefail
shopt -s inherit_errexit

url="${UPSTREAM_URL:-https://github.com/$UPSTREAM}"
version_file=.github/upstream-version
read -r old_name old_sha < "$version_file"

if [ "$FOLLOW" = releases ]; then
  new_name=$(git ls-remote --tags --refs "$url" | sed -nE 's#.*refs/tags/(v[0-9]+\.[0-9]+\.[0-9]+)$#\1#p' | sort -V | tail -n 1)
  ref="refs/tags/$new_name"
else
  new_name=""
  ref=refs/heads/main
fi
git fetch --quiet --no-tags "$url" "+$ref:refs/upstream/new"
new_sha=$(git rev-parse 'refs/upstream/new^{commit}')
if [ -z "$new_name" ]; then
  new_name="$(git show -s --format=%cs "$new_sha")-${new_sha:0:7}"
fi

# The branding was rebuilt on a commit just after v0.4.0, so the same tag also means nothing new.
if [ "$new_sha" = "$old_sha" ] || [ "$new_name" = "$old_name" ]; then
  echo "Already on the newest version, $old_name."
  echo "found=false" >> "$GITHUB_OUTPUT"
  exit 0
fi
if ! git merge-base --is-ancestor "$old_sha" "$new_sha"; then
  echo "::error::$new_name doesn't build on $old_name. The author rewrote their history, so this update needs a person."
  exit 1
fi

branch="update/$new_name"
if [ -n "$(gh pr list --head "$branch" --state all --json number --jq '.[].number')" ]; then
  echo "You already have an update request for $new_name."
  echo "found=false" >> "$GITHUB_OUTPUT"
  exit 0
fi

# GitHub doesn't let a workflow change workflow files, so updates keep this repo's own.
keep_workflows() {
  GIT_INDEX_FILE=$(mktemp -u)
  export GIT_INDEX_FILE
  git read-tree "$1"
  git rm -r -f --quiet --cached --ignore-unmatch .github/workflows
  git read-tree --prefix=.github/workflows/ HEAD:.github/workflows
  git commit-tree "$(git write-tree)" -m "$1"
  rm -f "$GIT_INDEX_FILE"
  unset GIT_INDEX_FILE
}
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
base=$(keep_workflows "$old_sha")
theirs=$(keep_workflows "$new_sha")
if ! tree=$(git merge-tree --write-tree --name-only --merge-base="$base" HEAD "$theirs"); then
  echo "$tree"
  echo "::error::$new_name clashes with this repo's own changes in the files above, so this update needs a person."
  exit 1
fi

GIT_INDEX_FILE=$(mktemp -u)
export GIT_INDEX_FILE
git read-tree "$tree"
blob=$(printf '%s %s\n' "$new_name" "$new_sha" | git hash-object -w --stdin)
git update-index --add --cacheinfo "100644,$blob,$version_file"
commit=$(git commit-tree "$(git write-tree)" -p HEAD -m "Update to $new_name")
rm -f "$GIT_INDEX_FILE"
unset GIT_INDEX_FILE
git push --quiet --force origin "$commit:refs/heads/$branch"

# The author's text goes in code blocks, so names and numbers in it don't notify anyone or become links.
# head can stop reading early, which would fail the pipe.
set +o pipefail
titles=$(git log --no-merges --format=%s "$old_sha..$new_sha" | tr -d '`' | cut -c 1-160)
count=$(printf '%s\n' "$titles" | wc -l)
if [ "$count" = 1 ]; then changes="1 change"; else changes="$count changes"; fi
removals=$(printf '%s\n' "$titles" | grep -iE '\b(remov|retir|drops?\b|dropped|deprecat|replac|break|no longer)' | head -n 40)
migrations=$(git diff --name-only "$old_sha" "$new_sha" -- "$MIGRATIONS" | grep '\.sql$' | sed 's#.*/##' | head -n 60)
{
  echo "**$old_name → $new_name**, $changes by the author. [See them all]($url/compare/${old_sha:0:12}...${new_sha:0:12})"
  if [ "$FOLLOW" = releases ]; then
    echo
    echo "[The author's release notes]($url/releases/tag/$new_name)"
  fi
  if [ -n "$removals" ]; then
    printf '\n### Possibly removed or replaced\n\nPicked out by keyword, so it can miss things.\n\n```\n%s\n```\n' "$removals"
  fi
  if [ -n "$migrations" ]; then
    printf '\n### Database changes\n\nThese run when you merge, and going back to the old version does not undo them.\n\n```\n%s\n```\n' "$migrations"
  else
    printf '\n### Database changes\n\nNone.\n'
  fi
  printf '\n### All changes\n\n```\n%s\n```\n' "$(printf '%s\n' "$titles" | head -n 200)"
} > "$NOTES"

{
  echo "found=true"
  echo "version=$new_name"
  echo "branch=$branch"
} >> "$GITHUB_OUTPUT"
echo "Found $new_name."
