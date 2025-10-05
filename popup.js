import init, { greet } from './pkg/devtools.js';

async function main() {
  await init();
  
  document.getElementById('greet').addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const output = greet(name);
    console.log("test")
    document.getElementById('output').textContent = output;
  });
}

main();
