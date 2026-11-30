const elementoCidade = document.getElementById('cidade');
console.log(elementoCidade);
elementoCidade.textContent = "Sao paulo";


const tempo = 2

const elementoTemperatura = document.getElementById('temperatura');
console.log(elementoTemperatura);
elementoTemperatura.textContent = tempo + '°';


const maxima = 32;
const minima = 18;

const elementoMaxMin = document.getElementById('max-min');
console.log(elementoMaxMin);
elementoMaxMin.textContent = maxima + '°/' + minima + '°';


function localizacao(loc) {
    const latitude = loc.coords.latitude;
    const longitude = loc.coords.longitude;
    const temp = 'https://api.open-meteo.com/v1/forecast?latitude='
        + latitude + '&longitude=' + longitude
        + '&hourly=temperature_2m&current=temperature_2m';
    fetch(temp).then(chegou).then(mostratempo);

    const local = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + latitude + '&longitude=' + longitude + '&localityLanguage=pt';

    fetch(local).then(chegou).then(mostralocal);



    console.log(local);
};

function chegou(graus) {
    return (graus.json());
};


function mostralocal(dadoslocal) {
    const localAtual = dadoslocal.localityInfo.administrative[4].name;
    elementoCidade.textContent = localAtual

    console.log(localAtual)
};

function mostratempo(dadostempo) {
    const temperaturaAtual = dadostempo.current.temperature_2m;
    console.log(Math.round(temperaturaAtual))
    elementoTemperatura.textContent = Math.round(temperaturaAtual) + '°';
};

navigator.geolocation.getCurrentPosition(localizacao);