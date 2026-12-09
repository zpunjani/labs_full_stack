# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Lab 5.2

1: What changes you wanted to make in your application?
  -  The changes I wanted to make is that not everyone could delete the organization. I applied role-based authorization. Only the user with the admin role could delete the organization entries. 
  -  Also, ensured that not all users can create employees. It makes sense that only the Admin has the authorization of created and deleting employees and organization.

2: What tool or tools you've made use of to make this change
  - I used the Clerk tool to make these changes
  - I tried using POSTMAN too but some tests could not work.

3: How this change affects the user experience?
  - This experience provides security and improves the experience to the user.
  - This allows the users to only view the employees and organization and not see any add employee or organization and delete organization button. This helps prevent users from performing actions that they should not or are not allowed to.

4: How does this change affect my understanding of the application?
  - I could understand how authorization and authentication could affect some actions. I understood that managing user access is very important. Like having only admins to create and delete both employees and organizations, avoiding users to perform any action by mistake. 