// 1. Create the object called myProfile
const myProfile = {
  name: "Alice",
  age: 28,
  country: "Nigeria",
  hobby: "photography"
};

// 2. Write the function displayProfile(person)
function displayProfile(person) {
  console.log(`${person.name} is ${person.age} years old, lives in ${person.country}, and enjoys ${person.hobby}.`);
}

// 3. Call the function
displayProfile(myProfile);
// Output: Alice is 28 years old, lives in Nigeria, and enjoys photography.
