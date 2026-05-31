function formatMessage(scope: string, message: string) {
  console.log(`[${scope}]: ${message}`);
}

export function logError(scope: string, error: Error) {
  console.error("❌", formatMessage(scope, error.message));
}

export function logWarning(scope: string, message: string) {
  console.warn("⚠️", formatMessage(scope, message));
}

export function logInfo(scope: string, message: string) {
  console.warn("ℹ️", formatMessage(scope, message));
}
