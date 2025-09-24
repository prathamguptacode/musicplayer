console.log("js is fun");
async function givemusic() {
    let songfolder = await fetch('http://127.0.0.1:3000/songs/');
    let songtxt = await songfolder.text();
    let sgelement = document.createElement('div');
    sgelement.innerHTML = songtxt;
    let response = sgelement.getElementsByTagName('a');
    song = [];
    for (let index = 0; index < response.length; index++) {
        const element = response[index];
        if (element.href.endsWith('.mp3')) {
            song.push(element.href);
        }
    }
    // console.log(song);
    return song;
}
async function playsong() {
    // let psong=await givemusic();
    // let audio=new Audio(psong[0]);
    // audio.play();

    // audio.addEventListener("loadeddata",()=>{
    //     console.log(audio.duration,audio.currentSrc,audio.currentTime);
    // })
}
// playsong();

givemusic();

async function updatelibrary() {
    let lib = document.querySelector(".dynamicsongnames");
    let songs = await givemusic();
    for (let index = 0; index < songs.length; index++) {
        let element = songs[index];
        // element=String(element);
        element = element.split("/songs/")[1];
        element = element.replaceAll("-", " ");
        element = element.replaceAll("1", "");
        element = element.replaceAll("2", "");
        element = element.replaceAll("3", "");
        element = element.replaceAll("4", "");
        element = element.replaceAll("5", "");
        element = element.replaceAll("6", "");
        element = element.replaceAll("7", "");
        element = element.replaceAll("8", "");
        element = element.replaceAll("9", "");
        element = element.replaceAll(".mp", "");
        songs[index] = element;
    }
    console.log(songs);
    for (let index = 0; index < songs.length; index++) {
        let currentsong;
        const element = songs[index];
        lib.innerHTML += `<li>
                        <img src="music.svg" alt="" class="invert musicicon">
                        <div class="musicdetails">
                            <div class="songname">${element}</div>
                            <div class="artistname">Pratham ji</div>
                        </div>
                        <button class="playbutton">
                            playnow
                            <img src="play.svg" alt="" class="invert playbt">
                        </button>
                    </li>`

    }
    console.log(Array.from(document.querySelector(".dynamicsongnames").getElementsByTagName("li")));
    Array.from(document.querySelector(".dynamicsongnames").getElementsByTagName("li")).forEach((e)=>{
        console.log(e.querySelector(".info"));
    })
    
}
updatelibrary();