


export const person = {
  lastName: 'Stark',
  age: 45,
  address: {
    city: 'New York',
    zip: 51323,
    lat: 14.23232,
    lng: 34.5667
  }
}; // as const; esto es para cambiar nuestro objeto a solo lectura y que no lo puedan cambiar de valores sus propiedades




// const person2 = {...person, address: {...person.address}};
const person2 = structuredClone(person); // clonar el objeto person

person2.lastName = 'Parker';
person2.address.city = 'LA';


console.log({person});
console.log({person2});