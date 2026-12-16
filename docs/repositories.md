# Splitting the monorepo

Proposal, based on the links found in `mimeit-monorepo` on 2026-12-16. Nothing has been moved yet.

## Target

| Repository | Takes | Depends on |
| --- | --- | --- |
| `mimeit-design-system` | This package | Nothing |
| `mimeit-website` | `apps/website` | Design system, API contact endpoint |
| `mimeit-cast-receiver` | `apps/cast-receiver` | Design system, Cast protocol |
| `mimeit-api` | `services/api` | Nothing; owns `openapi.yaml` |
| `mimeit-manager` | `apps/manager`, `packages/types` | Design system, API contract |
| `mimeit-mobile` | `apps/mobile` | Design system, API, Cast protocol |
| `mimeit-unity` | `apps/unity`, `packages/unity-core` | Design system, API, Cast protocol |

`unity-core` stays with Unity: the Unity manifest and compile check both reference it by path.

## What the monorepo guarantees today

Each of these needs a replacement before its apps separate.

| Link | Today | After the split |
| --- | --- | --- |
| Brand | Two `mimeit-theme.css` files plus copies in mobile, Unity and the API admin | This package, pinned by tag |
| API contract | `make contracts-check` compares two files | API repository publishes `openapi.yaml` per release; manager pins one and checks it in CI |
| Cast messages | Sender and receiver change in one commit | Version number in the protocol; the receiver supports the current and previous version |
| Game engine | TypeScript engine ported by hand to C# | Shared test fixtures that both engines run |
| Translations | `apps/unity/Tools/sync-i18n.py` reads the mobile files | Unity reads a tagged mobile release, or translations get their own package |
| Deploys | Root `Makefile` deploys website, cast, manager and API | Each repository deploys itself; secrets are recreated in each |

## Order

1. **Design system**: create the repository and tag `v0.1.0`.
2. **Adopt it inside the monorepo**, one app per pull request. Visual changes are then reviewed apart from the move.
3. **Website**: fewest links, so it proves the process.
4. **Cast receiver**, once the protocol has a version number.
5. **API, then manager**, once the contract is published.
6. **Mobile**: move release signing and store secrets with care.
7. **Unity** last: it depends on mobile's engine and translations.

For each move: copy with history (`git filter-repo --path apps/<name>`), get CI and one deploy
passing from the new repository, then delete the folder from the monorepo. Never leave two active copies.

Also update the monorepo's `AGENTS.md`, which currently says it is the only active repository.
