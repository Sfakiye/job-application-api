/**
 * Base class for errors the API knows how to handle.
 */
export class AppError extends Error {
    public readonly code: string;
    public readonly statusCode: number;

    /**
     * @param message - Human-readable description of the error.
     * @param code - Short machine-readable error code.
     * @param statusCode - HTTP status code to send to the client.
     */
    constructor(message: string, code: string, statusCode: number) {
        super(message);
        this.name = this.constructor.name;
        this.code = code;
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

/**
 * Error thrown by the repository layer when a database operation fails.
 */
export class RepositoryError extends AppError {
    /**
     * @param message - Description of what went wrong.
     * @param code - Error code, defaults to "REPOSITORY_ERROR".
     * @param statusCode - HTTP status code, defaults to 500.
     */
    constructor(message: string, code: string = "REPOSITORY_ERROR", statusCode: number = 500) {
        super(message, code, statusCode);
    }
}

/**
 * Error thrown by the service layer for business-rule failures.
 */
export class ServiceError extends AppError {
    /**
     * @param message - Description of what went wrong.
     * @param code - Error code, defaults to "SERVICE_ERROR".
     * @param statusCode - HTTP status code, defaults to 400.
     */
    constructor(message: string, code: string = "SERVICE_ERROR", statusCode: number = 400) {
        super(message, code, statusCode);
    }
}