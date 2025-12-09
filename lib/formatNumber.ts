/**
 * Big Number Formatter for Idle/Clicker RPG Games
 * Handles conversion from scientific notation to game-friendly abbreviations
 */

// Latin prefixes for number naming
const UNITS = ['', 'Un', 'Duo', 'Tre', 'Quattuor', 'Quin', 'Sex', 'Septen', 'Octo', 'Novem'];
const TENS = ['', 'Dec', 'Vigint', 'Trigint', 'Quadragint', 'Quinquagint', 'Sexagint', 'Septuagint', 'Octogint', 'Nonagint'];
const HUNDREDS = ['', 'Cent', 'Ducent', 'Trecent', 'Quadringent', 'Quingent', 'Sescent', 'Septingent', 'Octingent', 'Nongent'];

export interface NumberFormat {
  abbreviation: string;
  fullName: string;
  scientificNotation: string;
  value: number;
}

/**
 * Get the name and abbreviation for a given exponent
 */
function getNameForExponent(exp: number): { name: string; abbrev: string } {
  // Handle basic cases
  if (exp < 3) return { name: '', abbrev: '' };
  if (exp < 6) return { name: 'Thousand', abbrev: 'K' };
  if (exp < 9) return { name: 'Million', abbrev: 'M' };
  if (exp < 12) return { name: 'Billion', abbrev: 'B' };
  if (exp < 15) return { name: 'Trillion', abbrev: 'T' };
  if (exp < 18) return { name: 'Quadrillion', abbrev: 'q' };
  if (exp < 21) return { name: 'Quintillion', abbrev: 'Q' };
  if (exp < 24) return { name: 'Sextillion', abbrev: 's' };
  if (exp < 27) return { name: 'Septillion', abbrev: 'S' };
  if (exp < 30) return { name: 'Octillion', abbrev: 'O' };
  if (exp < 33) return { name: 'Nonillion', abbrev: 'N' };
  if (exp < 36) return { name: 'Decillion', abbrev: 'd' };

  // For numbers beyond Decillion, use Latin prefix system
  // Formula: Each group of 3 zeros after 10^3 represents the next -illion
  // 10^3 = thousand, 10^6 = million (1st -illion), 10^9 = billion (2nd -illion), etc.
  const illionIndex = Math.floor(exp / 3) - 1; // -1 because thousand is not an -illion
  
  if (illionIndex < 10) {
    // Already handled above
    return { name: '', abbrev: '' };
  }

  // Calculate position in the Latin naming system
  // Subtract 10 because we start custom naming after Decillion (index 10)
  const position = illionIndex - 10;
  
  const ones = position % 10;
  const tens = Math.floor(position / 10) % 10;
  const hundreds = Math.floor(position / 100) % 10;

  let prefix = '';
  let abbrev = '';

  // Build the Latin prefix
  if (ones > 0) {
    prefix += UNITS[ones];
    abbrev += UNITS[ones].substring(0, 1).toLowerCase();
  }
  if (tens > 0) {
    prefix += TENS[tens];
    abbrev += TENS[tens].substring(0, 1);
  }
  if (hundreds > 0) {
    prefix += HUNDREDS[hundreds];
    abbrev += HUNDREDS[hundreds].substring(0, 1);
  }

  const fullName = prefix + 'illion';
  
  // If no prefix was built, it means we're at an edge case
  if (!prefix) {
    return { name: 'Unknown', abbrev: '?' };
  }

  // Build abbreviation - take first letter of each Latin component
  if (!abbrev) {
    abbrev = prefix.substring(0, 3).toUpperCase();
  } else {
    abbrev = abbrev.substring(0, 1).toLowerCase() + abbrev.substring(1);
  }

  return { name: fullName, abbrev };
}

/**
 * Format a number into idle game notation
 */
export function formatNumber(num: number | string): string {
  // Convert string to number if needed
  const value = typeof num === 'string' ? parseFloat(num) : num;

  if (isNaN(value) || !isFinite(value)) {
    return 'Invalid';
  }

  // Handle negative numbers
  const isNegative = value < 0;
  const absValue = Math.abs(value);

  // Less than 1,000 - show raw number
  if (absValue < 1000) {
    return value.toFixed(2).replace(/\.?0+$/, '');
  }

  // Calculate the exponent (power of 10)
  const exponent = Math.floor(Math.log10(absValue));
  
  // Calculate the coefficient (number before the exponent)
  const coefficient = absValue / Math.pow(10, exponent);

  // Get the appropriate suffix
  const suffix = getNameForExponent(exponent);

  if (!suffix.abbrev) {
    // Fallback to scientific notation if we can't name it
    return `${(isNegative ? -1 : 1) * parseFloat(coefficient.toFixed(2))}e${exponent}`;
  }

  // Format the result
  const formattedCoefficient = coefficient.toFixed(2).replace(/\.?0+$/, '');
  return `${isNegative ? '-' : ''}${formattedCoefficient}${suffix.abbrev}`;
}

/**
 * Get detailed information about a formatted number
 */
export function getNumberInfo(num: number | string): NumberFormat {
  const value = typeof num === 'string' ? parseFloat(num) : num;
  const absValue = Math.abs(value);

  if (absValue < 1000) {
    return {
      abbreviation: value.toString(),
      fullName: value.toString(),
      scientificNotation: value.toString(),
      value: value
    };
  }

  const exponent = Math.floor(Math.log10(absValue));
  const coefficient = absValue / Math.pow(10, exponent);
  const suffix = getNameForExponent(exponent);

  return {
    abbreviation: formatNumber(num),
    fullName: suffix.name,
    scientificNotation: `${coefficient.toFixed(2)}e${exponent}`,
    value: value
  };
}

/**
 * Generate a list of number formats for reference table
 */
export function generateNumberReference(maxExponent: number = 150): NumberFormat[] {
  const references: NumberFormat[] = [];
  
  // Start from 1,000 (10^3)
  for (let exp = 3; exp <= maxExponent; exp += 3) {
    const value: number = Math.pow(10, exp);
    const suffix = getNameForExponent(exp);
    
    if (suffix.abbrev) {
      references.push({
        abbreviation: `1${suffix.abbrev}`,
        fullName: suffix.name,
        scientificNotation: `1e${exp}`,
        value: value
      });
    }
  }

  return references;
}

/**
 * Parse a number from various input formats
 */
export function parseNumberInput(input: string): number {
  // Remove commas and spaces
  const cleaned = input.replace(/[,\s]/g, '');
  
  // Try to parse as a regular number first
  const asNumber = parseFloat(cleaned);
  if (!isNaN(asNumber)) {
    return asNumber;
  }

  // Try to parse scientific notation
  const scientificMatch = cleaned.match(/^([-+]?\d*\.?\d+)e([-+]?\d+)$/i);
  if (scientificMatch) {
    return parseFloat(cleaned);
  }

  return NaN;
}
