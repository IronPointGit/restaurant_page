import mainpic from './images/main-pic.jpg'

const homePage = () => {
    const thisDiv = document.getElementById('content');

    const pageHeader = document.createElement('h1');
    pageHeader.textContent = 'Fuse Italy';

    const paragraph = document.createElement('p');
    paragraph.textContent = 'This restaurant is a fusion restaurant of italian and british food';

    const mainImage = document.createElement('img');

    mainImage.src = mainpic;

    thisDiv.append(pageHeader, paragraph, mainImage);



}

export default homePage;
