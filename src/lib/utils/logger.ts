/**
 * Thin wrapper over the console, so server logs reach the console in every
 * environment. `debug` only speaks in development.
 */
type Context = Record<string, unknown>;

const given = (...values: unknown[]) => values.filter((v) => v !== undefined);

export const log = {
  debug(message: string, context?: Context) {
    if (process.env.NODE_ENV === "development") {
      console.debug(message, ...given(context));
    }
  },
  info(message: string, context?: Context) {
    console.info(message, ...given(context));
  },
  warn(message: string, context?: Context) {
    console.warn(message, ...given(context));
  },
  error(message: string, error?: unknown, context?: Context) {
    console.error(message, ...given(error, context));
  },
};
