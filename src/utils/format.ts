export function formatCurrency(amount: number, withDecimals = true): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  });
}

export function formatPeso(amount: number, withDecimals = true): string {
  return `₱ ${formatCurrency(amount, withDecimals)}`;
}

export function formatPesoTight(amount: number, withDecimals = true): string {
  return `₱${formatCurrency(amount, withDecimals)}`;
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'JD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function maskMobileNumber(mobile: string): string {
  const digits = mobile.replace(/\D/g, '');
  if (digits.length < 7) return mobile;
  const prefix = digits.slice(0, 4);
  const suffix = digits.slice(-3);
  return `${prefix}  •••  •${suffix}`;
}

export function formatPhPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  // Expect 09XXXXXXXXX (11 digits) or 9XXXXXXXXX (10 digits)
  let local = digits;
  if (local.startsWith('63') && local.length >= 12) {
    local = local.slice(2);
  } else if (local.startsWith('0') && local.length === 11) {
    local = local.slice(1);
  }
  if (local.length === 10) {
    return `+63 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6, 10)}`;
  }
  return raw;
}

export function generateRefNo(): string {
  const part1 = Math.floor(1000 + Math.random() * 9000);
  const part2 = Math.floor(100 + Math.random() * 900);
  const part3 = Math.floor(100000 + Math.random() * 900000);
  return `${part1} ${part2} ${part3}`;
}

export function getCurrentTimeLabel(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
