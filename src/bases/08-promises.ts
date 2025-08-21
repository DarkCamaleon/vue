

import type { Hero } from "../data/heroes";
import { getHeroById } from "./07-import-export";
// console.log('inicio');


// new Promise ( ( resolve , reject ) => {
//     // console.log(' cuerpo de la promesa');
//     setTimeout( () => {
//       // resolve('se cumplio ');
//       reject('no se cumplio ');

//     }, 1000);

// }).then(
//   (message) => {
//     console.log(message);
//   }
// ).catch( errorMessage => console.log(errorMessage))
// .finally( ()=> console.log('fin de la promesa '));

// console.log('fin');


const getHeroByIdAsync = ( id : number ): Promise<Hero> => {
  return new Promise( (resolve, reject ) => {
    setTimeout( ()=>{
      const hero : Hero = getHeroById(id);

      console.log(hero);

      hero ? resolve(hero) : reject(` heroe no encontrado #${id}`);
    }, 1500);
  });
};

getHeroByIdAsync(10)
  .then((hero) => console.log("el nombre es ", hero.name))
  .catch((alert));