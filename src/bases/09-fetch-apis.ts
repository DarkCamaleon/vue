import type { GIFResponse } from '../interfaces/gif.response';


const apiKey = 'xWGUalplpZdydb2W9f0R1KUnqN7no4pC';


fetch(`https://api.giphy.com/v1/gifs/random?api_key=${ apiKey }`)
.then( (resp) => {
  return resp.json()
})
.then( (body : GIFResponse) => console.log( body.data ))
.catch( (err) => console.info( err ));