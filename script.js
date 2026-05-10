document.addEventListener('DOMContentLoaded', () => {
    const mainCard = document.getElementById('mainCard');
    const giftBox = document.getElementById('giftBox');
    const resetBtn = document.getElementById('resetBtn');
    const surpriseMessage = document.getElementById('surpriseMessage');
    const heroImage = document.getElementById('heroImage');
    const garden = document.getElementById('garden');

    const data = [
        {
            text: "Hayatımızın her anında varlığıyla bize güç veren, sevgisiyle yön gösteren ve hiçbir karşılık beklemeden yanımızda duran annelerimiz; aslında hayatın en büyük öğretmenleridir. Onların emeği, sabrı ve sevgisi olmadan bugün olduğumuz kişi olamazdık. Anneler Günü kutlu olsun. 💐",
            img: "hero_1.png"
        },
        {
            text: "Bir annenin sevgisi, kelimelerle tarif edilemeyecek kadar derin ve güçlüdür. En zor anlarımızda bile bizi ayakta tutan, umudumuzu kaybettiğimizde yeniden inanmamızı sağlayan o görünmez güç hep onların kalbinden gelir. ❤️",
            img: "hero_2.png"
        },
        {
            text: "Hayat yolculuğumuzda ilk adımımızı atarken elimizden tutan, düştüğümüzde bizi kaldıran ve her zaman arkamızda sessizce duran annelerimiz; aslında tüm başarılarımızın temelinde yer alır. Onların emeği her şeyin üzerindedir. 🌸",
            img: "hero_3.png"
        },
        {
            text: "Fedakârlık denildiğinde akla ilk gelen annelerimizdir. Kendi hayallerinden bile vazgeçip çocuklarının hayallerini büyüten, gecesini gündüzüne katan tüm anneler; dünyanın en büyük kahramanlarıdır. 💐",
            img: "hero_4.png"
        },
        {
            text: "Bir annenin gülüşü, bir evin huzurudur. Onların varlığı sadece bir aileyi değil, geleceği de şekillendirir. Sevgiyle büyüten, sabırla öğreten tüm annelerimiz her şeyin en güzelini hak ediyor. ❤️",
            img: "hero_5.png"
        },
        {
            text: "Bugün, sadece bir kutlama değil; bize hayat veren, bizi biz yapan ve her daim sevgisiyle yolumuzu aydınlatan annelerimizin değerini yeniden hatırlama günüdür. Tüm annelerin Anneler Günü sevgiyle ve minnetle kutlu olsun. 🌷",
            img: "hero_6.png"
        }
    ];

    // Gift opening logic
    giftBox.addEventListener('click', () => {
        giftBox.classList.add('open');
        
        // Select random data entry
        const randomChoice = data[Math.floor(Math.random() * data.length)];
        
        // Update content
        surpriseMessage.textContent = randomChoice.text;
        heroImage.src = randomChoice.img;

        // Transition the card after a short delay
        setTimeout(() => {
            mainCard.classList.add('open');
            createConfetti();
        }, 600);
    });

    // Reset logic
    resetBtn.addEventListener('click', () => {
        mainCard.classList.remove('open');
        giftBox.classList.remove('open');
    });

    // Heart creation logic
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-20px';
        const duration = Math.random() * 3 + 4;
        heart.style.setProperty('--duration', duration + 's');
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        
        garden.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    setInterval(createHeart, 400);

    // Confetti effect
    function createConfetti() {
        const colors = ['#ff8fa3', '#ff4d6d', '#fff', '#ffd700'];
        for (let i = 0; i < 60; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.top = '50%';
            confetti.style.left = '50%';
            confetti.style.width = '12px';
            confetti.style.height = '12px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = i % 2 === 0 ? '50%' : '2px';
            confetti.style.zIndex = '1000';
            
            document.body.appendChild(confetti);

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 400 + 100;
            const destinationX = Math.cos(angle) * distance;
            const destinationY = Math.sin(angle) * distance;

            const animation = confetti.animate([
                { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
                { transform: `translate(${destinationX}px, ${destinationY}px) scale(1) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 1000 + 1500,
                easing: 'cubic-bezier(0, .9, .57, 1)',
                delay: Math.random() * 200
            });

            animation.onfinish = () => confetti.remove();
        }
    }
});
