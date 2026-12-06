const contact = () => {
    const content = document.getElementById('content');

    const phone = document.createElement('div');
    const phoneHeader = document.createElement('h1');
    const phoneInfo = document.createElement('p');

    phoneHeader.textContent = 'Phone';
    phoneInfo.textContent = '1234567890';
    phone.append(phoneHeader, phoneInfo);
    content.appendChild(phone); 

    const email = document.createElement('div');
    const emailHeader = document.createElement('h1');
    const emailInfo = document.createElement('p');

    emailHeader.textContent = 'Email';
    emailInfo.textContent = 'FusingItaly@italianfusion.com';
    email.append(emailHeader, emailInfo);
    content.appendChild(email); 

    const address = document.createElement('div');
    const addressHeader = document.createElement('h1');
    const addressInfo = document.createElement('p');

    addressHeader.textContent = 'Address';
    addressInfo.style.whiteSpace = 'pre-line';
    addressInfo.textContent = '123 Italy Street\nBrooklyn\nNY\n12345';
    address.append(addressHeader, addressInfo);
    content.appendChild(address);

}

export default contact;