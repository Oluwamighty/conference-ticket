    const ticketName = document.querySelector("#name");
    const ticketEmail = document.querySelector("#email-span")
    const ticketGit = document.querySelector(".git-username")
    const ticketCardName = document.querySelector(".card-name")
    const savedData = localStorage.getItem("userData");
    const ticketAvatar = document.querySelector(".ticket-avatar");
    const tickerID = document.querySelector(".random")

    const randomNumber = Math.floor(Math.random() * 100000)

    if(savedData){
    const parsedData = JSON.parse(savedData);
    ticketName.textContent = parsedData.name;
    ticketEmail.textContent = parsedData.email;
    ticketGit.textContent = parsedData.git;
    ticketAvatar.src = parsedData.image
    ticketCardName.textContent = parsedData.name;
    tickerID.textContent = "#" + randomNumber;
  }

