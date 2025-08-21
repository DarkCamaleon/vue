import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'

// import './bases/01-const-let';
// import './bases/02-object';
// import './bases/03-array';
// import './bases/04-function';
// import './bases/05-desestructuracion-obj';
// import './bases/06-desestructuracion-array';
// import './bases/07-import-export';
// import './bases/08-promises';
import './bases/09-fetch-apis';


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>

  </div>
`

