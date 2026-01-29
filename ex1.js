let book = prompt("Enter book name:");
let author = prompt("Enter author name:");
let yearOfPublication = prompt("Enter year of publication:");
if (yearOfPublication == 2026) {
    console.log(`The book "${book}" by ${author} is a new release.`);
} else if(yearOfPublication < 2021) {
    console.log(`The book "${book}" by ${author} The book is quite new.`);
} else {
    console.log(`The book "${book}" by ${author} The book is old.`);
}