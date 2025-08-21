export function caesarCipher(str, shift) {
    const result = [...str].map((l) => {
        let code = l.charCodeAt(0);

        if (code >= 65 && code <= 90) {
            code = (((code - 65 + shift) % 26) + 65);
        } else if (code >= 97 && code <= 122) {
            code = (((code - 97 + shift) % 26) + 97);
        }
        return code;
    });
    return String.fromCharCode(...result)
}

console.log(caesarCipher('HeLLo', 3));
