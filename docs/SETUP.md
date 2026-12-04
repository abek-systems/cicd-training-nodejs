# Instructor setup

## Company organization

1. While signed into `dev-abek-systems`, create a **Free** organization. Preferred handle: `abek-systems`, subject to GitHub availability. Company: **ABEK Systems Ltd**. Contact: **dev@abeksystems.com**. An authorized representative must accept GitHub's company agreement.
2. Set the display name and company website https://abeksystems.com. Add a second authorized owner using their own GitHub account; the company must nominate that person. Enable 2FA on owner accounts and store recovery codes in company-controlled storage. Do not share the developer account password.
3. Set default organization repository access to **None**. Create `instructors` and `cohort-01` teams. Give instructors Maintain and the cohort Write on this lab only; company commercial repositories stay separate. Require member 2FA after confirming recovery access and enrollment.
4. Create public repository `cicd-training-nodejs`, with no generated README. Publish **this folder only**. Do not publish the parent directory. Use company-approved Git author identity; authenticate `gh` as `dev-abek-systems` before using it (the previously installed CLI account was a different user with invalid credentials).
5. After the first CI run registers the status name, protect `main`: require PR, one approving review, dismiss stale approvals, require **Node checks**, require conversations resolved, block force pushes/deletion. Apply protection to administrators too. A second person is required to approve another person's PR; do not claim review proof from a single account.
6. Give `instructors` Write or higher, uncomment `.github/CODEOWNERS`, and enable code owner reviews if desired. Students must not receive organization Owner or repository Admin.

## Free hosting projects

Use a company-controlled Cloudflare account. Create **two Pages Direct Upload projects**, both with production branch `main`:

- `abek-cicd-staging` (or an available equivalent)
- `abek-cicd-production` (training sandbox)

Record the actual generated `pages.dev` URLs. Use Direct Upload, not automatic Git integration, so hosting cannot deploy untested commits around the Actions pipeline. No custom domain is required. Do not connect the real company website.

A company administrator must create a Cloudflare API token with **Account / Cloudflare Pages / Edit**, restricted to the training account, and enter it directly in GitHub environment secrets. Never put the token in source, worksheets, chat, screenshots or shell command arguments. A dedicated training Cloudflare account reduces the token's reach.

## GitHub environment configuration

Create `staging` and `training-production` in repository Settings → Environments. Allow deployments from `main` only in both. Configure these independently:

| Kind | Name | Value |
|---|---|---|
| Variable | `CLOUDFLARE_ACCOUNT_ID` | Company training Cloudflare account ID |
| Variable | `CLOUDFLARE_PROJECT_NAME` | Actual Pages project name for this environment |
| Variable | `DEPLOY_URL` | Actual project URL, including `https://` |
| Secret | `CLOUDFLARE_API_TOKEN` | Scoped token entered directly by administrator |

For `training-production`, set an instructor as required deployment reviewer. With two instructors, prevent self-review. With only the initiating owner available, leave self-review allowed for an initial owner demonstration and explicitly record that it is not independent approval. Disable administrator bypass where supported. The environment must be configured **before the first production workflow run**; a workflow reference can create an unprotected environment automatically.

Public demonstration repositories support the Free-plan controls used here; private organization repositories have paid-plan restrictions. Do not buy an upgrade without company approval.

Set repository Actions variable `DEPLOYMENTS_ENABLED` to `true` only after hosting and both environments are configured. Before this, CI checks/builds run and staging is explicitly skipped. A skipped staging run cannot be promoted.

## First verified delivery

1. Push `main`. Wait for **CI and staging** to finish successfully. Confirm the staging version JSON contains the full pushed commit, and save its run ID.
2. Actions → **Promote or roll back training production** → Run workflow → branch `main` → source_run = that numeric run ID → purpose `release`.
3. Check the validation summary, review the selected source run, approve the environment job, then verify production. Staging and production must show the same commit and build ID.
4. Complete the exercises. Download `staging-proof-*` and `production-proof-*` artifacts and save PR/run/deployment links in the worksheet. A green build alone does not demonstrate a live deployment.

## Rollback

Choose an earlier successful **CI and staging** run from this repository's `main` push, whose release artifact still exists. Dispatch the production workflow with that run ID and purpose `rollback`. Approve deployment. Verify production now reports the earlier commit. Do not choose the production workflow's own run ID. Failed or PR runs are rejected. If the artifact expired, this lab cannot perform the same-artifact rollback: restore from a separately archived release using a separately reviewed recovery process.

## Troubleshooting

- Missing secret/account/project: finish environment configuration; do not print the secret.
- Pending approval: an authorized instructor must approve the environment job.
- Merge blocked with only one account: invite a nominated second instructor; authors cannot approve their own PR.
- Artifact missing: confirm source run and 30-day retention window.
- Wrong commit on site: smoke check fails; confirm project URL and prevent external/manual deployments during the exercise.
- Local HTTP test EPERM: allow the local test runner to bind localhost in the execution environment.
