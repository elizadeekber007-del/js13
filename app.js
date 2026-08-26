let user = {
    name: "Akbar",
    age: 19
};

user.setAge = function(newAge) {
    this.age = newAge;
};

user.getYearsBeforeRetirement = function() {
    return 65 - this.age;
};

// Meselen
user.setAge(27);

console.log("Yaş:", user.age);
console.log("Pensiyaya qalan illər:", user.getYearsBeforeRetirement());