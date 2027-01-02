import { NextRequest, NextResponse } from "next/server";
import type { ZodType } from "zod";
import { log } from "@/lib/utils/logger";

interface ApiHandlerConfig<TQuery> {
  /** Validates the query string. */
  schema?: ZodType<TQuery>;
  handler: (query: TQuery) => Promise<object>;
}

/**
 * Wraps a GET route: validates the query string and shapes the response. A
 * result without its own `success` is sent as `data`.
 */
export function createApiHandler<TQuery = undefined>({
  schema,
  handler,
}: ApiHandlerConfig<TQuery>) {
  return async (request: NextRequest): Promise<NextResponse> => {
    try {
      let query = undefined as TQuery;
      if (schema) {
        const parsed = schema.safeParse(
          Object.fromEntries(new URL(request.url).searchParams),
        );
        if (!parsed.success) {
          return NextResponse.json(
            {
              success: false,
              error: "Datos de entrada inválidos",
              details: parsed.error.issues.map((issue) => issue.message),
            },
            { status: 400 },
          );
        }
        query = parsed.data;
      }

      const result = await handler(query);
      return NextResponse.json(
        "success" in result ? result : { success: true, data: result },
      );
    } catch (error) {
      log.error("API handler error", error);
      // The detail is logged above; callers only get a generic message, so
      // internal error text never reaches the browser.
      return NextResponse.json(
        { success: false, error: "Error interno del servidor" },
        { status: 500 },
      );
    }
  };
}
