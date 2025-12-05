const girisAlani = document.getElementById('gorev-input');
const ekleButonu = document.getElementById('ekle-btn');
const gorevListesi = document.getElementById('gorev-listesi');


document.addEventListener('DOMContentLoaded', verileriGetir);


ekleButonu.addEventListener('click', gorevEkle);
girisAlani.addEventListener('keypress', function(tus){
    if (tus.key === 'Enter') gorevEkle();
});

function gorevEkle() {
    const gorevMetni = girisAlani.value;
    
    if (gorevMetni === '') {
        alert("Boş görev eklenemez!");
        return;
    }

    
    kutuyuOlustur(gorevMetni, false);

   
    yerelKaydet(gorevMetni);

    girisAlani.value = '';
}

function kutuyuOlustur(metin, tamamlandiMi) {
    const yeniLi = document.createElement('li');
    
    const yeniSpan = document.createElement('span');
    yeniSpan.textContent = metin;
    

    if (tamamlandiMi) {
        yeniSpan.classList.add('tamamlandi');
    }


    yeniSpan.addEventListener('click', function() {
        yeniSpan.classList.toggle('tamamlandi');

        durumuGuncelle(metin);
    });

  
    const silBtn = document.createElement('button');
    silBtn.textContent = 'X';
    silBtn.classList.add('sil-btn');
    
    silBtn.addEventListener('click', function() {
        yeniLi.remove(); 
        yerelSil(metin); 
    });

    yeniLi.appendChild(yeniSpan);
    yeniLi.appendChild(silBtn);
    gorevListesi.appendChild(yeniLi);
}



function yerelKaydet(gorev) {
    let gorevler;

    if (localStorage.getItem('gorevler') === null) {
        gorevler = [];
    } else {
        gorevler = JSON.parse(localStorage.getItem('gorevler'));
    }
    

    gorevler.push({ text: gorev, completed: false });
    

    localStorage.setItem('gorevler', JSON.stringify(gorevler));
}

function verileriGetir() {
    let gorevler;
    if (localStorage.getItem('gorevler') === null) {
        gorevler = [];
    } else {
        gorevler = JSON.parse(localStorage.getItem('gorevler'));
    }


    gorevler.forEach(function(gorevObjesi) {
        kutuyuOlustur(gorevObjesi.text, gorevObjesi.completed);
    });
}

function yerelSil(silinecekMetin) {
    let gorevler = JSON.parse(localStorage.getItem('gorevler'));
    
    const guncelDizi = gorevler.filter(gorev => gorev.text !== silinecekMetin);
    
    localStorage.setItem('gorevler', JSON.stringify(guncelDizi));
}

function durumuGuncelle(metin) {
    let gorevler = JSON.parse(localStorage.getItem('gorevler'));

    gorevler.forEach(gorev => {
        if (gorev.text === metin) {
            gorev.completed = !gorev.completed;
        }
    });

    localStorage.setItem('gorevler', JSON.stringify(gorevler));
}