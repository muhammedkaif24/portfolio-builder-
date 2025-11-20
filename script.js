function updatePreview(){
    let nameVal = document.getElementById("nameInput").value;
    let roleVal = document.getElementById("roleInput").value;
    let aboutVal = document.getElementById("aboutInput").value;

    document.getElementById("prevName").innerText = nameVal !== "" ? nameVal : "Your Name";
    document.getElementById("prevRole").innerText = roleVal !== "" ? roleVal : "Your Role";
    document.getElementById("prevAbout").innerText = aboutVal !== "" ? aboutVal : "Short description will appear here.";

    // skills list
    let skills = document.getElementById("skillsInput").value.split(",");
    let sList = document.getElementById("prevSkills");
    sList.innerHTML = "";
    for(let i=0;i<skills.length;i++){
        let s = skills[i].trim();
        if(s){
            let li = document.createElement("li");
            li.innerText = s;
            sList.appendChild(li);
        }
    }

    // project list
    let projects = document.getElementById("projectsInput").value.split(",");
    let pList = document.getElementById("prevProjects");
    pList.innerHTML = "";
    for(let j=0;j<projects.length;j++){
        let p = projects[j].trim();
        if(p){
            let li2 = document.createElement("li");
            li2.innerText = p;
            pList.appendChild(li2);
        }
    }
}

function downloadPortfolio(){
    let content = document.getElementById("template").outerHTML;

    let fullPage = `
        <html>
        <head>
        <title>My Portfolio</title>
        <style>
            body{font-family:Arial;padding:20px;background:#f1f1f1;}
            #template{background:#fff;padding:20px;border-radius:10px;}
        </style>
        </head>
        <body>${content}</body>
        </html>
    `;

    let file = new Blob([fullPage], {type:"text/html"});
    let a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = "portfolio.html";
    a.click();
}
