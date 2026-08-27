export function isPalindrome(s) {
  // Normalize: lowercase and keep only letters and digits
  const normalized = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  // Two-pointer approach
  let left = 0;
  let right = normalized.length - 1;
  
  while (left < right) {
    if (normalized[left] !== normalized[right]) {
      return false;
    }
    left++;
    right--;
  }
  
  return true;
}
