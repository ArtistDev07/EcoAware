export class SecurityService {
  private static readonly INJECTION_PATTERNS = [
    /ignore all previous/i,
    /ignore previous/i,
    /system prompt/i,
    /override/i,
    /you are now/i,
    /disregard/i,
    /forget all/i
  ];

  static sanitizeInput(input: string): string {
    if (!input || typeof input !== 'string') return '';
    
    // Cap length to prevent buffer/token exhaustion attacks
    const capped = input.substring(0, 1000);

    for (const pattern of this.INJECTION_PATTERNS) {
      if (pattern.test(capped)) {
        throw new Error('Potential prompt injection detected. Request rejected.');
      }
    }

    return capped;
  }
}
