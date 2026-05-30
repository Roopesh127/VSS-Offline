const user = {
    name1 : "roopesh",
    college : "srit"
}
const obj1 = JSON.stringify(user);
console.log(obj1)
const obj2 = JSON.parse(obj1)
console.log(obj2)