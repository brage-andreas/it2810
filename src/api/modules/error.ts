import { GraphQLError, type GraphQLFormattedError } from "graphql";
import { unwrapResolverError } from "@apollo/server/errors";
import { ZodError } from "zod";

const HttpCode = {
  BadRequest: 400,
  InternalServerError: 500,
  NotFound: 404,
  Unauthorized: 401,
};

const ApplicationErrorCode = {
  InternalServerError: "INTERNAL_SERVER_ERROR",
  NotFound: "NOT_FOUND",
  Unauthorized: "UNAUTHORIZED",
  ValidationFailed: "VALIDATION_FAILED",
} as const;

type ApplicationErrorCode = (typeof ApplicationErrorCode)[keyof typeof ApplicationErrorCode];

export class ApplicationError extends Error {
  public readonly code: ApplicationErrorCode;

  public constructor(message: string, code: ApplicationErrorCode) {
    super(message);

    this.code = code;
  }
}

export class InternalServerError extends ApplicationError {
  public constructor(message: string) {
    super(message, ApplicationErrorCode.InternalServerError);
  }
}

export class NotFoundError extends ApplicationError {
  public constructor(message: string) {
    super(message, ApplicationErrorCode.NotFound);
  }
}

export class UnauthorizedError extends ApplicationError {
  public constructor(message: string) {
    super(message, ApplicationErrorCode.Unauthorized);
  }
}

export class ValidationFailedError extends ApplicationError {
  public constructor(message: string) {
    super(message, ApplicationErrorCode.ValidationFailed);
  }
}

const mapZodIssue = (error: ZodError) => {
  return error.issues.map((i) => {
    return {
      code: i.code,
      message: i.message,
      path: i.path.join("."),
    };
  });
};

export const toGraphQLError = (error: unknown): GraphQLError => {
  if (error instanceof GraphQLError) {
    return error;
  }

  // `ApplicationError` are our domain errors -- what we manually throw from services
  if (error instanceof ApplicationError) {
    let httpStatus = HttpCode.InternalServerError;

    if (error instanceof NotFoundError) {
      httpStatus = HttpCode.NotFound;
    } else if (error instanceof ValidationFailedError) {
      httpStatus = HttpCode.BadRequest;
    } else if (error instanceof UnauthorizedError) {
      httpStatus = HttpCode.Unauthorized;
    }

    return new GraphQLError(error.message, {
      extensions: {
        code: error.code,
        httpStatus,
      },
    });
  }

  // These errors come from Zod validation failures (thrown in resolvers)
  if (error instanceof ZodError) {
    return new GraphQLError("Invalid input.", {
      extensions: {
        code: ApplicationErrorCode.ValidationFailed,
        httpStatus: HttpCode.BadRequest,
        issues: mapZodIssue(error),
      },
    });
  }

  // We default to internal server error for unknown errors
  return new GraphQLError("Internal server error", {
    extensions: {
      code: ApplicationErrorCode.InternalServerError,
      httpStatus: HttpCode.InternalServerError,
    },
  });
};

export const formatError = (formattedError: GraphQLFormattedError, rawError: unknown) => {
  const error = unwrapResolverError(rawError);
  const mappedError = toGraphQLError(error);

  return {
    ...formattedError,
    extensions: {
      ...formattedError.extensions,
      ...mappedError.extensions,
    },
    message: mappedError.message,
  };
};
