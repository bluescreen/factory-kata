export function encode(text, shift) {
  shift = ((shift % 26) + 26) % 26;
  
  return text.split('').map(char => {
    if (char >= 'a' && char <= 'z') {
      const charCode = char.charCodeAt(0) - 'a'.charCodeAt(0);
      return String.fromCharCode(((charCode + shift) % 26) + 'a'.charCodeAt(0));
    } else if (char >= 'A' && char <= 'Z') {
      const charCode = char.charCodeAt(0) - 'A'.charCodeAt(0);
      return String.fromCharCode(((charCode + shift) % 26) + 'A'.charCodeAt(0));
    }
    return char;
  }).join('');
}

export function decode(text, shift) {
  return encode(text, -shift);
}
