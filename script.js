const filmler = [
    {
        isim: "The Shawshank Redemption",
        aciklama: "Esaretin Bedeli (The Shawshank Redemption), haksız yere cinayet suçundan hapse giren Andy Dufresne’in özgürlük umudunu hiç kaybetmeden Shawshank Hapishanesi’nde hayata tutunma hikâyesidir. Andy, zekâsı ve kararlılığıyla hem arkadaşlarının hem de izleyicilerin yüreğine umut aşılar.",
        resim: "esaretinbedeli.jpg",
        fragman: "https://www.youtube.com/embed/6hB3S9bIaco"
    },
    {
        isim: "The Godfather",
        aciklama: "The Godfather (Baba), güçlü Corleone mafya ailesinin lideri Vito Corleone’nin ve ailesinin suç dünyasındaki mücadelesini anlatır. Ailenin en küçük oğlu Michael, başlangıçta bu hayattan uzak durmak isterken zamanla acımasız bir lidere dönüşür.",
        resim: "thegodfather.jpg",
        fragman: "https://www.youtube.com/embed/sY1S34973zA"
    },
    {
        isim: "The Dark Knight",
        aciklama: "The Dark Knight (Kara Şövalye), Batman’in Gotham şehrini kaosa sürükleyen Joker’e karşı verdiği mücadeleyi anlatır. Film, adalet, fedakârlık ve ahlaki sınırların sorgulandığı karanlık bir süper kahraman hikâyesidir.",
        resim: "thedarkknight.jpg",
        fragman: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        isim: "The Godfather Part II",
        aciklama: "The Godfather Part II (Baba 2), Corleone ailesinin geçmişi ve Michael Corleone’nin güç mücadelesini paralel şekilde anlatır. Filmde genç Vito’nun mafya dünyasında yükselişiyle, Michael’ın ailesini korumak adına giderek yalnızlaşması ustaca işlenir.",
        resim: "thegodf2.jpg",
        fragman: "https://www.youtube.com/embed/9O1Iy9od7-A"
    },
    {
        isim: "12 Angry Men",
        aciklama: "12 Angry Men (12 Kızgın Adam), bir cinayet davasında jüri üyelerinin karar verme sürecini konu alır. Başlangıçta suçlu olduğuna emin oldukları sanığın masum olabileceğini düşünen bir jüri üyesi, diğerlerini ikna etmeye çalışarak adaletin gücünü ortaya koyar.",
        resim: "12ofkeliadam.jpg",
        fragman: "https://www.youtube.com/embed/_13J_9B5jEk"
    },
    {
        isim: "The Lord of the Rings: The Return of the King",
        aciklama: "The Lord of the Rings: The Return of the King (Yüzüklerin Efendisi: Kralın Dönüşü), Orta Dünya’nın kaderini belirleyecek son savaşı konu alır. Frodo ve Sam yüzüğü yok etmek için zorlu bir yolculuğa çıkarken, Aragorn kral olarak halkını birleştirir ve kötülüğe karşı son savaşı verir.",
        resim: "yuzuklerinefendisi.jpg",
        fragman: "https://www.youtube.com/embed/r5X-hFf6Bwo"
    },
    {
        isim: "Schindler’s List",
        aciklama: "Schindler’s List (Schindler’in Listesi), II. Dünya Savaşı sırasında Alman sanayici Oskar Schindler’in, fabrikasında çalıştırdığı yüzlerce Yahudi’yi ölüm kamplarından kurtarmasını konu alır. Gerçek bir hikâyeye dayanan film, insanlık, vicdan ve umut temalarını derin biçimde işler.",
        resim: "schindlerlist.jpg",
        fragman: "https://www.youtube.com/embed/gG22XNhtnoY"
    },
    {
        isim: "Forrest Gump",
        aciklama: "Forrest Gump, düşük zekâya sahip ama saf kalpli Forrest’ın, 20. yüzyılın önemli olayları arasında tesadüfen kahramana dönüşmesini anlatır. Film, sevgi, kader ve azmin insan hayatını nasıl şekillendirdiğini duygusal bir dille işler.",
        resim: "forrestgump.jpg",
        fragman: "https://www.youtube.com/watch?v=Mj9IA9tTfio"
    },
    {
        isim: "The Good, the Bad and the Ugly",
        aciklama: "The Good, The Bad and The Ugly (İyi, Kötü ve Çirkin), Amerikan İç Savaşı döneminde gizli bir altın hazinesinin peşine düşen üç ödül avcısının hikâyesini anlatır. Farklı amaçlarla yola çıkan bu üç adamın kaderi, açgözlülük ve ihanetle örülü bir macerada kesişir.",
        resim: "ikc.jpg",
        fragman: "https://www.youtube.com/embed/WCN5JJY_wiA"
    },
    {
        isim: "Fight Club",
        aciklama: "Fight Club, sıradan hayatından sıkılan bir adamın, karizmatik Tyler Durden ile yeraltı dövüş kulübü kurmasını konu alır. Zamanla bu kulüp, tüketim toplumuna ve kimlik arayışına karşı bir başkaldırıya dönüşür.",
        resim: "fightclub.jpg",
        fragman: "https://www.youtube.com/embed/SUXWAEX2jlg"
    }
];

const filmListesi = document.getElementById('film-list');

filmler.forEach(film => {
    const section = document.createElement('section');
    section.classList.add('film');

    section.innerHTML = `
        <img src="${film.resim}" alt="${film.isim}">
        <div class="film‑bilgi">
            <h2>${film.isim}</h2>
            <p>${film.aciklama}</p>
            <iframe src="${film.fragman}" frameborder="0" allowfullscreen></iframe>
        </div>
    `;

    filmListesi.appendChild(section);
});
