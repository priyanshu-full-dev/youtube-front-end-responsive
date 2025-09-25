let on = document.querySelector("#clickOn")
let off = document.querySelector("#clickOff")
const videoGrid = document.querySelector(".video-grid");


let sideBar = document.querySelector(".nav-slider")
on.addEventListener("click", function () {
    sideBar.style.left = "0%";
    videoGrid.style.position="fixed";
    
});
off.addEventListener("click", function () {
    sideBar.style.left = "-100%";
    videoGrid.style.position="relative";

});
videoGrid.addEventListener("click",function(){
    sideBar.style.left="-100%";
    videoGrid.style.position="relative";


});
 h








// Create video card
let createElement = function (video,image,logo,chnName,viewss,dayss,vdonm) {
    const videoCard = document.createElement("div");
    videoCard.className = "video-card";

    // <-- Add YouTube video URL here -->
    videoCard.setAttribute("data-video", video);

    // Thumbnail
    const thumbnail = document.createElement("div");
    thumbnail.className = "thumbnail";
    const thumbImg = document.createElement("img");
    thumbImg.src = image;
    thumbImg.alt = "Thumbnail";
    thumbnail.appendChild(thumbImg);
    // hover image

    // Video info
    const videoInfo = document.createElement("div");
    videoInfo.className = "video-info";

    // Channel picture
    const channelPic = document.createElement("div");
    channelPic.className = "channel-pic";
    const channelImg = document.createElement("img");
    channelImg.src = logo;
    channelImg.alt = "Channel";
    channelPic.appendChild(channelImg);

    // Video details
    const videoDetails = document.createElement("div");
    videoDetails.className = "video-details";

    const title = document.createElement("h4");
    title.textContent = vdonm;

    const channelName = document.createElement("p");
    channelName.textContent = chnName;

    // Days + views
    const days = document.createElement("div");
    days.className = "days";

    const views = document.createElement("p");
    views.textContent = `${viewss} views •`;

    const time = document.createElement("p");
    time.textContent = `${dayss} ago`;

    days.appendChild(views);
    days.appendChild(time);

    // Build details
    videoDetails.appendChild(title);
    videoDetails.appendChild(channelName);
    videoDetails.appendChild(days);

    // Build info
    videoInfo.appendChild(channelPic);
    videoInfo.appendChild(videoDetails);

    // Assemble card
    videoCard.appendChild(thumbnail);
    videoCard.appendChild(videoInfo);
    videoGrid.appendChild(videoCard)

    // Add click listener for autoplay overlay

videoCard.addEventListener("click", () => {
    const videoSrc = videoCard.getAttribute("data-video");
    const autoplaySrc = videoSrc.includes("?") ? videoSrc + "&autoplay=1" : videoSrc + "?autoplay=1";

    const playerContent = document.getElementById("player-content");
    const player = document.getElementById("player");

    playerContent.innerHTML = `<iframe src="${autoplaySrc}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    player.style.display = "flex";
});

// Add to grid
videoGrid.appendChild(videoCard);

}




const videos = [
    {
        videoUrl: "https://www.youtube.com/embed/ZeM20OQPnPU?si=nFV6WkFq3LPee063",
        thumbUrl: "https://i.ytimg.com/vi/ZeM20OQPnPU/hqdefault.jpg",
        channelImgUrl: "https://yt3.ggpht.com/W6hlyHF8FP_YVLnkzBGQYtdpf0hB8pILZvQYw4jMYIqgcGeS1RBTvk9VHUXGk3mDZhhv-26o-zc=s68-c-k-c0x00ffffff-no-rj",
        channelName: "Sony SUB",
        views: "33M views",
        timeAgo: "8 year ago",
        titleText: "Jetha ने दी Sundar को Warning | Taarak Mehta Ka Ooltah Chashmah | Jetha Jasoos",
        imageh: "https://i.ytimg.com/an_webp/NegKvyTiCY4/mqdefault_6s.webp?du=3000&sqp=COjbwMYG&rs=AOn4CLAh_hemXfEwVFeZOs_kAiPvDkeVeQ"
    },
    {
        videoUrl: "https://www.youtube.com/embed/mGW7Mzdye1I?si=BaBuElJvQM8Z7KnR",
        thumbUrl: "https://i.ytimg.com/vi/mGW7Mzdye1I/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAABr8kmuOkl_UUHGr7eUMz4gbjzQ",
        channelImgUrl: "https://yt3.ggpht.com/4l8EVYasVxYT2gjYKzp2ls2_t7jvyEMhraMC-OVZuz0Cu_KrA0l678sCfY1vxGSL7SHE3zZYCA=s68-c-k-c0x00ffffff-no-rj",
        channelName: "Tech Burner",
        views: "70k",
        timeAgo: "5 hours",
        titleText: "Apple iPhone Air Review - What Apple Didn't tell you !",
        imageh: "https://i.ytimg.com/an_webp/mGW7Mzdye1I/mqdefault_6s.webp?du=3000&sqp=CPDGwMYG&rs=AOn4CLAsFGGBmH6nSOIdTOfHK954aaT9jw"
    },
      {
    videoUrl: "https://www.youtube.com/embed/kRFBhJnq2Y8?si=Lm6cnBDtKY8ghbnj",
    thumbUrl: "https://i.ytimg.com/vi/kRFBhJnq2Y8/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDRYg_2JaeXuVdw5ZEWgT-vFCmcsQ",
    channelImgUrl: "https://yt3.ggpht.com/ViKExEzCWSYzFEsG0kXIzRQbHogihwBClEoeEiquq9zZOSNEV69FTuratvMyhtW-QGAVSHCfwV8=s88-c-k-c0x00ffffff-no-rj",
    channelName: "Lo-Fi 2307",
    views: "5.6M",
    timeAgo: "1 year",
    titleText: "Saiyaara | Full Song Audio Jukebox | Trending song | New Music Album 2025 |",
    imageh: ""
  },
  {
    videoUrl: "https://www.youtube.com/embed/VeAYpzd4e4U?si=jrljE9st9_TQDbRO",
    thumbUrl: "https://i.ytimg.com/vi/VeAYpzd4e4U/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLC7CMPB-x5PLea7KFoWIJzZmld9jQ",
    channelImgUrl: "https://yt3.ggpht.com/t8z86Svc4diX-k6VHCZ7AY0EFgVin91qLZigPwJLnavVaB0YPa0etWa-c7bG1BUEcbB4U4im=s48-c-k-c0x00ffffff-no-rj",
    channelName: "Sheryians Coding School",
    views: "31k",
    timeAgo: "6 days",
    titleText: "How to Get Placed in Tech in 2025 (No Luck, Just Skills)",
    imageh: "https://i.ytimg.com/an_webp/VeAYpzd4e4U/mqdefault_6s.webp?du=3000&sqp=CJPFwMYG&rs=AOn4CLDO06PVlBWg9I1oPzQXj6i6e_0nPQ"
  },  {
    videoUrl: "https://www.youtube.com/embed/VeAYpzd4e4U?si=jrljE9st9_TQDbRO",
    thumbUrl: "https://i.ytimg.com/vi/92dOpTSwZqE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBM1UR5SFNDrJeOGQ8aSIOgbSAn2A",
    channelImgUrl: "https://yt3.ggpht.com/5bRu_-LY5QEEChCHr1uq8HHyOiMvVE3Tq4XUeH6Zo_dDa_L3vK1xy5rqYro8-uZGcscO4kYm=s68-c-k-c0x00ffffff-no-rj",
    channelName: "TechBar",
    views: "270k",
    timeAgo: "9 hours",
    titleText: "My FAVORITE Phone DEALS in Amazon & Flipkart SALE ! *2025*",
    imageh: "https://i.ytimg.com/an_webp/92dOpTSwZqE/mqdefault_6s.webp?du=3000&sqp=CL3NwMYG&rs=AOn4CLA6H9VUwjoW1nFmNf1Jyojrk6E4bA"
  },{
    videoUrl: "https://www.youtube.com/embed/WsRcsZVBf6Y?si=RYloeRJbixHeQN_E",
    thumbUrl: "https://i.ytimg.com/vi/dKEQlM-ZBKE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDDYUpvCbisbn-fJi_Fv5v-BFWK-w",
    channelImgUrl: "https://yt3.ggpht.com/6p7LTvjA8wmweYTfSZYsJ5kOOoDSsNj_6MZO2lIugeBM17i_244I-j-7fYZisHGiQEMLpgqoMA=s48-c-k-c0x00ffffff-no-rj",
    channelName: "Sony LIV",
    views: "415k",
    timeAgo: "1 month",
    titleText: "My FAVORITE Phone DEALS in Amazon & Flipkart SALE ! *2025*",
    imageh: "https://i.ytimg.com/an_webp/Xm-2IFBFFdo/mqdefault_6s.webp?du=3000&sqp=CN6PwcYG&rs=AOn4CLA_XLmmIc1DG26HrQat6k6q770s3A"
  }
  ,{
    videoUrl: "https://www.youtube.com/embed/g6AHGNWScEA?si=eQeB95mVqoInS6OB",
    thumbUrl: "https://i.ytimg.com/vi/g6AHGNWScEA/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLC-7lJyPHvbWpanHbwSVP7qWJdOCg",
    channelImgUrl: "https://yt3.ggpht.com/VunTf0NzCeboiPjbesBdnQuxaF3Lja7UGRbBGQAWRJgMSTj9TTLO3pS1X9qPOJGCNnmPrXeY=s68-c-k-c0x00ffffff-no-rj",
    channelName: "T Series",
    views: "745k",
    timeAgo: "12 days",
    titleText: "Bonita 8K Video Song: Yo Yo Honey Singh | The Shams | Glory | Bhushan Kumar",
    imageh: ""
  }
   ,{
    videoUrl: "https://www.youtube.com/embed/CQ-ENHKLeN4?si=tqN1OJwF420It2ba",
    thumbUrl: "https://i.ytimg.com/vi/CQ-ENHKLeN4/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBixZbU36gExlNsh7rpR6awwvvN8Q",
    channelImgUrl: "https://yt3.ggpht.com/YUJG-QmAGDR0AZtUJMGAkjqvvNwe08UZNi-l_PNRyYiUhJxiVEQ1kKRk09u7l2dxkAeyfrz9=s68-c-k-c0x00ffffff-no-rj",
    channelName: "Techy Pathshala",
    views: "74k",
    timeAgo: "13 hours",
    titleText: "iPhone 17 Pro Max vs Samsung S25 Ultra  Camera, Gaming, Battery & Price Battle!",
    imageh: ""
  }
  ,{
    videoUrl: "https://www.youtube.com/embed/qcmekgbU_KE?si=nkXOI_-4eWZWWlf8",
    thumbUrl: "https://i.ytimg.com/vi/qcmekgbU_KE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAz3nIbU45KyAjOPBwcI-z6uFBYbA",
    channelImgUrl: "https://yt3.ggpht.com/4l8EVYasVxYT2gjYKzp2ls2_t7jvyEMhraMC-OVZuz0Cu_KrA0l678sCfY1vxGSL7SHE3zZYCA=s68-c-k-c0x00ffffff-no-rj",
    channelName: "Tech Burner",
    views: "513k",
    timeAgo: "3 weeks",
    titleText: "Google Pixel 10/10 Pro Unboxing - Biggest AI Upgrade !",
    imageh: "https://i.ytimg.com/an_webp/qcmekgbU_KE/mqdefault_6s.webp?du=3000&sqp=CIaRwcYG&rs=AOn4CLDNAaaDH7KFYYpw3VV0LHjp33cS4A"
  }
    // Add more video objects here easily
];



videos.forEach(video => {
    createElement(
        video.videoUrl,
        video.thumbUrl,
        video.channelImgUrl,
        video.channelName,
        video.views,
        video.timeAgo,
        video.titleText,
        video.imageh
    );
});
console.log(videos)





function closePlayer() {
    const player = document.getElementById("player");
    const playerContent = document.getElementById("player-content");
    

    player.style.display = "none";      // hide overlay
    playerContent.innerHTML = "";  
        // remove iframe to stop video
}
    const player = document.getElementById("player");
    const playerContent = document.getElementById("player-content");


 player.addEventListener("click",function(){
        player.style.display="none"
    playerContent.innerHTML = "";  

    }) 




