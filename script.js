const elementoCidade = document.getElementById('cidade');
const elementoTemperatura = document.getElementById('temperatura');
const elementoMaxMin = document.getElementById('max-min');
const elementoCondicao = document.getElementById('condicao');


function localizacao(loc) {
    const latitude = loc.coords.latitude;
    const longitude = loc.coords.longitude;
    const temp = 'https://api.open-meteo.com/v1/forecast?latitude='
        + latitude + '&longitude=' + longitude
        + '&daily=temperature_2m_max,temperature_2m_min,uv_index_max,uv_index_clear_sky_max,apparent_temperature_min,apparent_temperature_max,sunset,sunrise,daylight_duration,sunshine_duration&current=weather_code,is_day,temperature_2m,relative_humidity_2m&timezone=auto';
    fetch(temp).then(chegou).then(mostratempo);

    const local = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + latitude + '&longitude=' + longitude + '&localityLanguage=pt';

    fetch(local).then(chegou).then(mostralocal);
};

function chegou(graus) {
    return (graus.json());
};



function mostralocal(dadoslocal) {
    const cidadeaAtual = dadoslocal.localityInfo.administrative
    const localAtual = cidadeaAtual[cidadeaAtual.length - 1].name;
    elementoCidade.textContent = localAtual;
};

function mostratempo(dadostempo) {

    // temperatura do dia atual
    const temperaturaAtual = dadostempo.current.temperature_2m;
    elementoTemperatura.textContent = Math.round(temperaturaAtual) + '°';

    // maxima e minima do dia atual
    const maximaHoje = dadostempo.daily.temperature_2m_max[0];
    const minimaHoje = dadostempo.daily.temperature_2m_min[0];
    elementoMaxMin.textContent = Math.round(maximaHoje) + '°' + ' / ' + Math.round(minimaHoje) + '°';

    // Codicao do tempo
    const condicao = dadostempo.current.weather_code;
    elementoCondicao.textContent = condicao;
    if (0 === condicao || 1 === condicao) {
        elementoCondicao.textContent = 'Céu limpo'
    }
    else if (2 === condicao || 3 === condicao) {
        elementoCondicao.textContent = 'Nublado'
    }
    else if (45 === condicao || 48 === condicao) {
        elementoCondicao.textContent = 'Neblina'
    }
    else if (51 === condicao || 56 === condicao || 53 === condicao || 55 === condicao || 57 === condicao) {
        elementoCondicao.textContent = 'Chuva'
    }
    else if (61 === condicao || 66 === condicao || 80 === condicao) {
        elementoCondicao.textContent = 'Chuva leve'
    }
    else if (63 === condicao || 81 === condicao) {
        elementoCondicao.textContent = 'Chuva moderada'
    }
    else if (65 === condicao || 67 === condicao || 82 === condicao) {
        elementoCondicao.textContent = 'Chuva forte'
    }
    else if (71 === condicao || 85 === condicao) {
        elementoCondicao.textContent = 'Neve leve'
    }
    else if (73 === condicao || 77 === condicao) {
        elementoCondicao.textContent = 'Neve moderada'
    }
    else if (75 === condicao || 86 === condicao) {
        elementoCondicao.textContent = 'Neve forte'
    }
    else if (95 === condicao || 97 === condicao) {
        elementoCondicao.textContent = 'Tempestade'
    }
    else if (96 === condicao || 99 === condicao) {
        elementoCondicao.textContent = 'Tempestade com granizo'
    };


    // PREVISAO 5 DIAS
    const previsao = document.querySelectorAll('.dias');
    const preMax = document.querySelectorAll('.premax');
    const preMin = document.querySelectorAll('.premin');

    preMax[0].textContent = Math.round(dadostempo.daily.temperature_2m_max[1]) + '°';
    preMin[0].textContent = Math.round(dadostempo.daily.temperature_2m_min[1]) + '°';

    preMax[1].textContent = Math.round(dadostempo.daily.temperature_2m_max[2]) + '°';
    preMin[1].textContent = Math.round(dadostempo.daily.temperature_2m_min[2]) + '°';

    preMax[2].textContent = Math.round(dadostempo.daily.temperature_2m_max[3]) + '°';
    preMin[2].textContent = Math.round(dadostempo.daily.temperature_2m_min[3]) + '°';

    preMax[3].textContent = Math.round(dadostempo.daily.temperature_2m_max[4]) + '°';
    preMin[3].textContent = Math.round(dadostempo.daily.temperature_2m_min[4]) + '°';

    preMax[4].textContent = Math.round(dadostempo.daily.temperature_2m_max[5]) + '°';
    preMin[4].textContent = Math.round(dadostempo.daily.temperature_2m_min[5]) + '°';
    console.log(dadostempo.daily);
};

navigator.geolocation.getCurrentPosition(localizacao);