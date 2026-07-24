var e=document.getElementById("largeImg"),t=document.getElementById("thumbs");if(!t||!e)throw Error("The gallery does not exist");t.addEventListener("click",function(t){t.preventDefault();var r=t.target.closest("a");if(r){var n=r.getAttribute("href");e.setAttribute("src",n)}});
//# sourceMappingURL=index.f0df59a3.js.map
