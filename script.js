// Fade animation

const elements = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

elements.forEach(section=>{
    section.classList.add("hidden");
    observer.observe(section);
});

// Navbar active link

const links = document.querySelectorAll("nav ul li a");

links.forEach(link=>{
    link.addEventListener("click",()=>{
        links.forEach(item=>{
            item.style.color="white";
        });

        link.style.color="#38bdf8";
    });
});

// Button hover effect

const button=document.querySelector("button");

button.addEventListener("mouseover",()=>{
    button.style.transform="scale(1.08)";
});

button.addEventListener("mouseout",()=>{
    button.style.transform="scale(1)";
});