export class ErrorPublicAPI extends Error {
  readonly status?: number;
  readonly path: string;
  readonly url: string;

  constructor(
    name: string,
    message: string,
    options: { path: string; url: string; status?: number; cause?: unknown },
  ) {
    super(message, { cause: options.cause });
    this.name = name;
    this.path = options.path;
    this.url = options.url;
    this.status = options.status;
  }
}
