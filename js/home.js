"use strict";

const ENABLE_MERCH = false;
const VIDEOS_SHOWN = 3;
const ANNOUNCEMENTS_SHOWN = 2;
const CREATOR_EMAIL = "halfabraincelleach@gmail.com";

const videos = [
    {
        title: "WE WENT ON A ROAD TRIP (GONE WRONG?!) | A Long Road",
        date: "Decemeber 17, 2026",
        description: "second time that i've used that (gone wrong) bit",
        thumbnail: "assets/images/video24.jpg",
        url: "https://youtu.be/V9oSGCh_Qh8?si=IhQdTIHYsO8e0HGi"
    },
     {
        title: "HUSS !!! | DIVE !!!",
        date: "November 29, 2026",
        description: "well uh very good video trust",
        thumbnail: "assets/images/video23.png",
        url: "https://youtu.be/pVW0YdulpFE?si=M3z1PU4UHUvhNcd5"
    },
    {
        title: "WELCOME TO IDIOT HOSPITAL | ANIMAL HOSPITAL",
        date: "October 4, 2026",
        description: "we are so sorry for october ;-;",
        thumbnail: "assets/images/video22.png",
        url: "https://youtu.be/SBxCESkESoc?si=mJkKKe5XHq2gJW15"
    },
    {
        title: "WE PLAY EVERY GAME EVER (100% not clickbait trust) | ANNIVERSARY EP 2!!!",
        date: "September 14, 2026",
        description: "this is not clickbait we play every game EVER",
        thumbnail: "assets/images/video21.png",
        url: "https://youtu.be/tH9KTuaiXU8"
    },
    {
        title: "THREE IDIOTS MAKE A TIMELINE | ANNIVERSARY EP 1!!!",
        date: "September 14, 2026",
        description: "we yap for 13 minutes",
        thumbnail: "assets/images/video20.png",
        url: "https://www.youtube.com/watch?v=HoiR7t19Bug"
    },
    {
        title: "AHHHHHHHH! |  Nullscape Ep 1",
        date: "August 11, 2026",
        description: "Jake gets insanely ragebaited lolz.",
        thumbnail: "assets/images/video19.png",
        url: "https://www.youtube.com/watch?v=xb2hCsCu_6E"
    },
    {
        title: "THE CAINE ARC COMPILATION",
        date: "July 25, 2026",
        description: "The whole Caine Arc in one sitting.",
        thumbnail: "assets/images/video18.jpg",
        url: "https://www.youtube.com/watch?v=WGsDX6hM128"
    },
    {
        title: "THERE ARE WAY TOO MANY FLOORS! | REGRETEVATOR",
        date: "July 21, 2026",
        description: "Sketchy becomes a pretty princess",
        thumbnail: "assets/images/video17.jpg",
        url: "https://www.youtube.com/watch?v=7RyDQArMNu8"
    },
    {
        title: "3 IDIOTS BURN DOWN A CAFE | THE HYBRID CAFE",
        date: "July 12, 2026",
        description: "we shouldn't work a 9/5-",
        thumbnail: "assets/images/video16.jpg",
        url: "https://www.youtube.com/watch?v=VZIHE1FTgcc"
    },
    {
        title: "IT'S ANNOUNCEMENT TIME!",
        date: "June 29, 2026",
        description: "hey we weren't dead",
        thumbnail: "assets/images/video15.png",
        url: "https://www.youtube.com/watch?v=bjsw2IJFvDc"
    },
    {
        title: "JAKE GOES INSANE (Theory Video)",
        date: "April 26, 2026",
        description: "And thats just a theory!",
        thumbnail: "assets/images/video14.png",
        url: "https://www.youtube.com/watch?v=kzHcu8QQghI"
    },
    {
        title: "WE'RE SO BACK!! | Blocktales Ep: 2!!",
        date: "April 19, 2026",
        description: "yo this series ain't dead :D",
        thumbnail: "assets/images/video13.png",
        url: "https://www.youtube.com/watch?v=7BXEgKTtg_A"
    },
    {
        title: "seals",
        date: "April 1, 2026",
        description: "seals.",
        thumbnail: "assets/images/video12.png",
        url: "https://www.youtube.com/watch?v=13VxiM5Xfo8"
    },
    {
        title: "WOW ANNONCMENT!!1!",
        date: "March 9, 2026",
        description: "channel updated",
        thumbnail: "assets/images/video11.png",
        url: "https://www.youtube.com/watch?v=-Uzfe-MhZm4"
    },
    {
        title: "3 IDIOTS GET SCARED IN MINECRAFT!!!",
        date: "February 28, 2026",
        description: "boo.",
        thumbnail: "assets/images/video10.png",
        url: "https://www.youtube.com/watch?v=R790GlXdlK0"
    },
    {
        title: "Half A Braincell Each - Valentine (Laufey Cover)",
        date: "February 14, 2026",
        description: "Hope you enjoy the song, it took a while to make!",
        thumbnail: "assets/images/video9.png",
        url: "https://www.youtube.com/watch?v=q8S4iIMwmlM"
    },
    {
        title: "WELCOME TO SEASON 2 OF HALF A BRAINCELL EACH!!",
        date: "January 14, 2026",
        description: "season 2 started here or smt like that",
        thumbnail: "assets/images/video8.png",
        url: "https://www.youtube.com/watch?v=OJt4VO3iMus"
    },
    {
        title: "HALF OF A BRAINCELL'S BEST OF 2025!!!",
        date: "December 31, 2025",
        description: "season 1 go bye bye",
        thumbnail: "assets/images/video7.jpg",
        url: "https://www.youtube.com/watch?v=GQUZtkn2SI8"
    },
    {
        title: "MEREH CHRIMUS! REMINO GOT STARBUCKS- | DANDYS WORLD",
        date: "December 17, 2025",
        description: "christmas yay",
        thumbnail: "assets/images/video6.jpg",
        url: "https://www.youtube.com/watch?v=4QbxuT1_5c8"
    },
    {
        title: "WE GOT BEATEN UP IN A PIZZARIA | ONE MORE NIGHT",
        date: "December 9, 2025",
        description: "el fredrick lil scary",
        thumbnail: "assets/images/video5.png",
        url: "https://www.youtube.com/watch?v=fXBcSbvw_YI"
    },
    {
        title: "DRAGGING REMINO INTO THE BACKROOMS AND BECOMING BRITISH (HALLOWEEN P2)",
        date: "November 14, 2025",
        description: "please don't watch this",
        thumbnail: "assets/images/video4.png",
        url: "https://www.youtube.com/watch?v=QZHOl0K5J94"
    },
    {
        title: "3 IDIOTS REACT TO SOME VIDEOS! (HALLOWEEN VIDEO P1)",
        date: "November 2, 2025",
        description: "mwehehehe",
        thumbnail: "assets/images/video3.png",
        url: "https://www.youtube.com/watch?v=wrm9l4DwEtA"
    },
    {
        title: "idiots robbed people  they died a lot of times | Random Mafia Shooter",
        date: "August 21, 2025",
        description: "remino kill cops",
        thumbnail: "assets/images/video2.png",
        url: "https://www.youtube.com/watch?v=SaM2pgE9WYM"
    },
    {
        title: "ITS BLOCKTALES TIME! Ep: 1!!",
        date: "August 18, 2025",
        description: "The beginning",
        thumbnail: "assets/images/video1.png",
        url: "https://www.youtube.com/watch?v=4aulkkYrLsw"
    },
    {
        title: "Welcome to Half a Braincell Each! (2025)",
        date: "August 11, 2025",
        description: "fake beginning",
        thumbnail: "assets/images/video0.png",
        url: "https://www.youtube.com/watch?v=v1L754DPmCk"
    }
];

const announcements = [
    {
        date: "January 2027",
        title: "Welcome to the new website!",
        text: "The official website is now live! More videos are coming soon."
    }
];

const merch = [
    {
        name: "WIP",
        description: "WIP",
        image: "assets/images/idfk.jpg",
        url: "#"
    },
    {
        name: "WIP",
        description: "WIP",
        image: "assets/images/WIP.jpg",
        url: "#"
    },
    {
        name: "WIP",
        description: "WIP",
        image: "assets/images/WIP.jpg",
        url: "#"
    }
];

function esc(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function videoCard(video) {
    return `
        <a class="video-card" href="${esc(video.url)}" target="_blank" rel="noopener noreferrer">
            <div class="thumbnail">
                <img src="${esc(video.thumbnail)}" alt="${esc(video.title)} thumbnail" loading="lazy">
                <span class="thumbnail-play" aria-hidden="true">▶</span>
            </div>
            <div class="video-info">
                <h3>${esc(video.title)}</h3>
                <div class="video-date">${esc(video.date)}</div>
                <p class="video-description">${esc(video.description)}</p>
            </div>
        </a>
    `;
}

function announcementCard(item) {
    return `
        <article class="announcement">
            <div class="announcement-date">${esc(item.date)}</div>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.text)}</p>
        </article>
    `;
}

function merchCard(product) {
    return `
        <article class="merch-card">
            <div class="merch-image">
                <img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy">
            </div>
            <div class="merch-info">
                <h3>${esc(product.name)}</h3>
                <p>${esc(product.description)}</p>
                <a class="merch-link" href="${esc(product.url)}" target="_blank" rel="noopener noreferrer">View product →</a>
            </div>
        </article>
    `;
}

function setUpShowMore({ items, limit, drawItem, list, wrapper, button, moreText, lessText }) {
    const label = button.querySelector(".button-text");
    let expanded = false;

    function draw() {
        const shown = expanded ? items : items.slice(0, limit);
        list.innerHTML = shown.map(drawItem).join("");
        button.classList.toggle("expanded", expanded);
        button.setAttribute("aria-expanded", expanded);
        label.textContent = expanded ? lessText : moreText;
    }

    if (items.length > limit) {
        wrapper.classList.remove("hidden");
    }

    button.addEventListener("click", () => {
        expanded = !expanded;
        draw();
    });

    draw();
}

setUpShowMore({
    items: videos,
    limit: VIDEOS_SHOWN,
    drawItem: videoCard,
    list: document.getElementById("video-grid"),
    wrapper: document.getElementById("videos-more-container"),
    button: document.getElementById("videos-more-button"),
    moreText: "See More Videos",
    lessText: "Show Fewer Videos"
});

setUpShowMore({
    items: announcements,
    limit: ANNOUNCEMENTS_SHOWN,
    drawItem: announcementCard,
    list: document.getElementById("announcement-list"),
    wrapper: document.getElementById("announcements-more-container"),
    button: document.getElementById("announcements-more-button"),
    moreText: "See More Announcements",
    lessText: "Show Fewer Announcements"
});

if (ENABLE_MERCH) {
    document.getElementById("merch").classList.remove("hidden");
    document.getElementById("merch-nav-item").classList.remove("hidden");
    document.getElementById("merch-grid").innerHTML = merch.map(merchCard).join("");
}

const fanartForm = document.getElementById("fanart-form");
const formMessage = document.getElementById("form-message");

fanartForm.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(fanartForm);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const artwork = data.get("artwork").trim();
    const message = data.get("message").trim();

    const subject = `Fanart submission from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nArtwork: ${artwork}\n\nMessage:\n${message}`;

    window.location.href =
        `mailto:${CREATOR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formMessage.classList.add("show");
});
