export class SessionConflictError extends Error {
  constructor() {
    super('A session with this name already exists.');
    this.name = 'SessionConflictError';
  }
}

export class SessionReferenceError extends Error {
  constructor() {
    super('Choose an available location and instructor.');
    this.name = 'SessionReferenceError';
  }
}

export class SessionRuleError extends Error {
  constructor() {
    super('The session does not meet a database rule. Check capacity and available seats.');
    this.name = 'SessionRuleError';
  }
}
