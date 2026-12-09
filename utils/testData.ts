
export function generateUniqueName(prefix: string): string {
    return `${prefix}${Date.now()}`;
}
