import { type CombinedError } from "urql";

export const isNotFoundError = (error: CombinedError | null | undefined): boolean => {
  if (!error) {
    return false;
  }

  return error.graphQLErrors.some((error) => {
    // We always set these ourselves in the backend for not found errors
    return error.extensions.code === "NOT_FOUND" || error.extensions.httpStatus === 404;
  });
};

export const isValidationFailedError = (error: CombinedError | null | undefined): boolean => {
  if (!error) {
    return false;
  }

  return error.graphQLErrors.some((error) => {
    return error.extensions.code === "VALIDATION_FAILED" || error.extensions.httpStatus === 400;
  });
};
