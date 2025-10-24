const btn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input')
const imagesContainer = document.getElementById('images-container')

btn.addEventListener('click', function () {
    imagesContainer.innerHTML = ''
    let search = searchInput.value

    let http = new XMLHttpRequest();

    http.open('GET', `https://api.tenor.com/v1/search?q=${search}&key=LIVDSRZULELA&limit=10`);

    http.onreadystatechange = function () {
        if (http.readyState === 4 && http.status === 200) {
            var data = JSON.parse(http.response);
            console.log(data);
            let images = data.results
            displayImages(images)
        }
    };
    http.send();
})

function displayImages(images) {
    for (let i = 0; i < images.length; i++) {
        let imageSrc = images[i].media[0].gif.url
        let img = document.createElement('img')
        img.setAttribute('src', imageSrc)
        img.setAttribute('class', 'img-gif')
        console.log(img);
        imagesContainer.appendChild(img)
    }
}
