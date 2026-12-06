import pasta from './images/pasta.jpg';
import lasagnaPic from './images/lasagna.jpg';
import risottoPic from './images/risotto.jpg';

const menu = () => {
    const content = document.getElementById('content');

    const lasagna = document.createElement('div');
    const lasagnaHeader = document.createElement('h1');
    const lasagnaInfo = document.createElement('p');
    const lasagnaImage = document.createElement('img');

    lasagnaHeader.textContent = 'Lasagna';
    lasagnaInfo.textContent = 'Beef lasagna with pasta sheets combined with chopped tomatoes and an italian sauce';
    lasagnaImage.src = lasagnaPic;
    lasagna.append(lasagnaHeader, lasagnaInfo, lasagnaImage);
    content.appendChild(lasagna); 

    const spaghetti = document.createElement('div');
    const spaghettiHeader = document.createElement('h1');
    const spaghettiInfo = document.createElement('p');
    const spaghettiImage = document.createElement('img');

    spaghettiHeader.textContent = 'Spaghetti Bolognese';
    spaghettiInfo.textContent = 'Spaghetti combined with chopped tomatoes and an italian sauce and seasonings';
    spaghettiImage.src = pasta
    spaghetti.append(spaghettiHeader, spaghettiInfo, spaghettiImage);
    content.appendChild(spaghetti); 

    const risotto = document.createElement('div');
    const risottoHeader = document.createElement('h1');
    const risottoInfo = document.createElement('p');
    const risottoImg = document.createElement('img');
    risottoHeader.textContent = 'Risotto';
    risottoInfo.textContent = 'A chicken risotto, served with arborio rice in a creamy italian sauce and mushrooms';
    risottoImg.src = risottoPic;
    risotto.append(risottoHeader, risottoInfo, risottoImg);
    content.appendChild(risotto); 
}

export default menu;