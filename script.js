const joke= document.querySelector("#joke");
const btn= document.querySelector("#btn");
const url="https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,racist,explicit&type=single";
function say()
{
   fetch(url)
   .then(data=>data.json())
   .then(item =>{
    joke.textContent=`${item.joke}`;
   } );

}