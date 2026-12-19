/**
 * Extracts a readable message from any thrown value.
 *
 * @param error - The value that was thrown.
 * @returns The error's message, or a generic fallback.
 */
export const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }
    if (typeof error === "string") {
        return error;
    }
    return "An unknown error occurred";
};

/**
 * Extracts an error code from any thrown value, such as a Firebase error.
 *
 * @param error - The value that was thrown.
 * @returns The error's code, or "UNKNOWN_ERROR".
 */
export const getErrorCode = (error: unknown): string => {
    if (typeof error === "object" && error !== null && "code" in error) {
        return String((error as { code: unknown }).code);
    }
    return "UNKNOWN_ERROR";
};

/**
 * Checks whether a thrown value is an Error with a code property.
 *
 * @param error - The value that was thrown.
 * @returns True if the value has a code property.
 */
export const hasErrorCode = (error: unknown): error is Error & { code: string } => {
    return error instanceof Error && "code" in error;
};

/**
 * Converts a Firebase or Firestore error code into an HTTP status code.
 *
 * @param error - The value that was thrown.
 * @returns The matching HTTP status code, or 500 if the code is unknown.
 */
export const getFirebaseErrorStatusCode = (error: unknown): number => {
    const code = getErrorCode(error).toLowerCase();

    const statusMap: Record<string, number> = {
        "not-found": 404,
        "5": 404,
        "already-exists": 409,
        "6": 409,
        "permission-denied": 403,
        "7": 403,
        "unauthenticated": 401,
        "16": 401,
        "invalid-argument": 400,
        "3": 400,
        "failed-precondition": 400,
        "9": 400,
        "resource-exhausted": 429,
        "8": 429,
        "unavailable": 503,
        "14": 503,
        "deadline-exceeded": 504,
        "4": 504,
    };

    const normalized = code.replace(/^(firestore|auth)\//, "");
    return statusMap[normalized] ?? 500;
};