
export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  requestResourceData?: any;
};

// A custom error to provide more context about Firestore permission errors.
// This is used in development to show a detailed error overlay.
export class FirestorePermissionError extends Error {
  constructor(public context: SecurityRuleContext) {
    const message = `
Firestore Security Rules Denied Request:
--------------------------------------
Operation: ${context.operation.toUpperCase()}
Path: /${context.path}
${context.requestResourceData ? `Request Data: ${JSON.stringify(context.requestResourceData, null, 2)}` : ''}
--------------------------------------
Check your Firestore Security Rules to allow this operation.
    `;
    super(message);
    this.name = 'FirestorePermissionError';
  }
}
