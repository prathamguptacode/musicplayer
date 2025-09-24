let sg = [];


async function dynamics() {
    // console.log("hiii");
    let a = await fetch("http://127.0.0.1:3000/songs");
    let response = await a.text();
    let mt = document.createElement("div");
    mt.innerHTML = response;
    let rm = mt.getElementsByTagName("a");
    let k = [];
    let mp = [];
    Array.from(rm).forEach((e) => {
        k.push(e.href)
    })
    console.log(k);
    k.forEach((e) => {
        if (e.includes("songs") && !e.includes(".DS")) {
            // console.log(e);
            mp.push(e);
        }
    })
    console.log(mp);
    let em = document.querySelector(".cardcontainer");

    for (const e of mp) {
        let namf = e.split("/")[4];
        let url = e;
        let kkm = await fetch(`${url}info.json`);
        let km = await kkm.json();
        // console.log(km.heading);
        let nm = km.heading;
        let ds = km.description;
        em.insertAdjacentHTML("beforeend", `<div class="card radius" data-folder=${namf}>
                            <div class="iplay">
                                <img src="play.svg" alt="" class="playicon">
                            </div>
                            <img src="${url}cover.jpg" alt="" class="radius cover">
                            <h2>${nm}</h2>
                            <div class="can ">${ds}!</div>
                        </div>`)
    }
}

async function logging(folder = "aloo") {
    let song = await fetch(`http://127.0.0.1:3000/songs/${folder}`);
    let response = await song.text();
    let em = document.createElement("div");
    em.innerHTML = response;
    // console.log(em.getElementsByTagName("a"));
    let dt = em.getElementsByTagName("a");
    let son = [];
    Array.from(dt).forEach((e) => {
        if (e.href.endsWith(".mp3")) {
            // console.log(e.href);
            son.push(e.href)
        }
    })
    return son;
}

async function man() {
    sg = await logging();
    // console.log("f workd");
    await dynamics();
    // console.log("hello caards");
    // console.log(document.querySelectorAll(".card"));
    Array.from(document.querySelectorAll(".card")).forEach((e) => {
        e.addEventListener("click", async () => {
            // console.log("f words are good");
            sg = [];
            // console.log(e.dataset["folder"]);
            sg = await logging(e.dataset["folder"])
            // console.log(sg);
            let em = document.querySelector(".dynamicsongnames")
            em.innerHTML = "";
            addlib(sg);
            play(sg[0]);
        })
    })
    return sg;
}

let current = new Audio("http://127.0.0.1:3000/songs/aloo/retro-lounge-389644.mp3");
current.volume = 1;

async function addlib(song = ["http://127.0.0.1:3000/songs/aloo/retro-lounge-389644.mp3"]) {
    // man();
    // sg = await logging();
    // let song = await man();
    // console.log(song);
    // console.log(song);
    let em = document.querySelector(".dynamicsongnames");
    song.forEach((e) => {
        let pep = e;
        e = e.split("/songs/")[1];
        r = e.split("-");
        let len = r.length;
        e = e.replaceAll(`${e.split("-")[len - 1]}`, " ");
        e = e.replaceAll("-", " ");
        em.innerHTML += `<li>
                        <img src="music.svg" alt="" class="invert musicicon">
                        <div class="musicdetails">
                            <div class="songname">${e}</div>
                            <div class="artistname">Pratham ji</div>
                        </div>
                        <button class="playbutton">
                            playnow
                            <img src="play.svg" alt="" class="invert playbt">
                        </button>
                        <div class="url" style="display: none">${pep}</div>
                    </li>`
    });
    let tempt = document.querySelector(".dynamicsongnames").getElementsByTagName("li");
    let tem = Array.from(tempt);
    console.log("made with love by pratham");
    tem.forEach(e => {
        // console.log(e.querySelector(".musicdetails"));
        e.addEventListener("click", () => {
            console.log(e);
            play(e.lastElementChild.innerHTML);
            //new edit here please delete it alert alert alert
            Audio.src = `${e.lastElementChild.innerHTML}`;
            //end 
            document.getElementsByClassName("playbtn")[0].src = "pause.svg"
            document.getElementsByClassName("song-name")[0].innerHTML = e.children[1].children[0].innerHTML;
        })
    })
    current.addEventListener("timeupdate", () => {
        min(current.currentTime, current.duration);
        document.getElementsByClassName("circle")[0].style.left = (current.currentTime / current.duration) * 100
            + "%";
        document.getElementsByClassName("whitebar")[0].style.width = (current.currentTime / current.duration) * 100
            + "%";
    })
    document.querySelector(".seekbar").addEventListener("click", (e) => {
        document.querySelector(".circle").style.left = (e.offsetX / e.target.getBoundingClientRect().width) * 100 + "%";
        document.getElementsByClassName("whitebar")[0].style.width = (e.offsetX / e.target.getBoundingClientRect().width) * 100 + "%";
        current.currentTime = current.duration * (e.offsetX / e.target.getBoundingClientRect().width);
    })
    //hovering
    document.querySelectorAll(".dynamicsongnames li").forEach(element => {
        element.addEventListener("mouseover", () => {
            element.querySelector("button").classList.toggle("playjs");
        })
    });
    document.querySelectorAll(".dynamicsongnames li").forEach(element => {
        element.addEventListener("mouseout", () => {
            element.querySelector("button").classList.toggle("playjs");
        })
    });
    document.querySelector(".ham").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0%";
    })
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-130%";
    })
    //previus and next butotons
    next.addEventListener("click", () => {
        // console.log("prev songjjkn");
        let tk = song.indexOf(current.src);
        let ck;
        let naam;
        if (tk - 1 == -1) {
            ck = song[song.length - 1]
            naam = tem[song.length - 1];
        }
        else {
            ck = song[tk - 1];
            naam = tem[tk - 1];
        }
        document.getElementsByClassName("song-name")[0].innerHTML = naam.children[1].children[0].innerHTML
        current.src = `${ck}`
        current.play();
    })
    previous.addEventListener("click", () => {
        console.log("prev song");
        let tk = song.indexOf(current.src);
        // console.log(tk);
        let ck;
        let naam;
        if (tk - 1 == -1) {
            ck = song[song.length - 1]
            naam = tem[song.length - 1];
        }
        else {
            ck = song[tk - 1];
            naam = tem[tk - 1];
        }
        document.getElementsByClassName("song-name")[0].innerHTML = naam.children[1].children[0].innerHTML
        current.src = `${ck}`
        current.play();
    })
    soundseek.addEventListener("click", (e) => {
        console.log(e);
        soundcircle.style.left = (e.offsetX / e.target.getBoundingClientRect().width) * 100 + "%";
        current.volume = (e.offsetX / e.target.getBoundingClientRect().width);
    })
}

addlib();
man();
bt();

function bt() {
    playbt.addEventListener("click", () => {
        if (current.paused) {
            current.play();
            document.getElementsByClassName("playbtn")[0].src = "pause.svg"
        }
        else {
            current.pause();
            document.getElementsByClassName("playbtn")[0].src = "play.svg"
        }
    })
}

function play(url) {
    current.src = `${url}`;
    current.play();
    document.getElementsByClassName("playbtn")[0].src = "pause.svg";
    // console.log(url);
}

function min(ct, dt) {
    let m = Math.floor(ct / 60);
    let s = Math.floor(ct % 60);
    let dm = Math.floor(dt / 60);
    let ds = Math.floor(dt % 60);

    if (m < 10) {
        m = "0" + m;
    }
    if (s < 10) {
        s = "0" + s;
    }
    if (dm < 10) {
        dm = "0" + dm;
    }
    if (ds < 10) {
        ds = "0" + ds;
    }
    if (ct < 0 || dt < 0) {
        m = 0;
        s = 0;
        ds = 0;
        dm = 0;
    }
    // console.log(m + ":" + s + "   " + dm + ":" + ds);
    let r = `${m}:${s}/${dm}:${ds}`;
    document.getElementsByClassName("duration")[0].innerHTML = r;
}

// made with love by pratham