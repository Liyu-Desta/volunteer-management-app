export const jwtConstants = {
  // Set JWT_SECRET in the environment; the default is only for local development.
  secret: process.env.JWT_SECRET ?? 'dev-only-change-me',
};
