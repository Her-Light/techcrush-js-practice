/**
 * Trims extra spaces and returns a formatted name string.
 * @param {string} firstName - The first name input.
 * @param {string} lastName - The last name input.
 * @returns {string} Formatted as 'LASTNAME, Firstname'.
 */
function formatName(firstName, lastName) {
    // Trim extra whitespace from both ends of the strings
    // Reference: String.prototype.trim() on MDN (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim)
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();

    // Convert last name to uppercase
    const upperLast = trimmedLast.toUpperCase();

    // Format first name: Capitalize first letter and lowercase the rest
    // Reference: JavaScript String Manipulation on GeeksforGeeks (https://geeksforgeeks.org)
    const formattedFirst = trimmedFirst.charAt(0).toUpperCase() + 
                           trimmedFirst.slice(1).toLowerCase();

    // Combine using a template literal
    // Reference: Template Literals on FreeCodeCamp (https://www.freecodecamp.org/news/what-does-the-dollar-sign-mean-in-javascript/)
    return `${upperLast}, ${formattedFirst}`;
}

// Test case
console.log(formatName('  esther  ', '  ogbu  ')); // Output: 'OGBU, Esther'
