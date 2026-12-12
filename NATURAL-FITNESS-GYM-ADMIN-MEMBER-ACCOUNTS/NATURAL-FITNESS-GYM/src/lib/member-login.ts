export function memberLoginEmail(memberCode: string) {
  const normalized = memberCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
  return `${normalized.toLowerCase()}@members.nfgym-login.com`;
}
