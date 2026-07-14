# Why does this `pages/` folder exist?

This empty `pages/` directory with a README is **intentional**.  
It exists as a project-level constraint to disable Next.js' legacy "Pages Router" autoloading,  
**enforcing a canonical Feature-Sliced Design (FSD) architecture** with exclusive usage of the App Router.

## Architectural constraint

- **Root-level** `app/` contains only routing glue and re-exports — _never_ business logic or UI.
- **FSD layers** (`src/app/`, `src/pages/`, `src/widgets/`, `src/features/`, `src/entities/`, `src/shared/`)  
  live strictly in `src/`, not at the root.
- `pages/` must remain present and empty to block Pages Router in Next.js ≥13.

## References

- [Feature-Sliced + Next.js: Official Docs](https://feature-sliced.design/docs/guides/tech/with-nextjs)

**Do not add files to this directory — it must stay empty.**
