const quotes = [

{
quote:"Believe you can and you're halfway there.",
author:"Theodore Roosevelt",
category:"Motivation"
},

{
quote:"The future depends on what you do today.",
author:"Mahatma Gandhi",
category:"Motivation"
},

{
quote:"Don't watch the clock; do what it does. Keep going.",
author:"Sam Levenson",
category:"Motivation"
},

{
quote:"Technology is best when it brings people together.",
author:"Matt Mullenweg",
category:"Technology"
},

{
quote:"Any sufficiently advanced technology is indistinguishable from magic.",
author:"Arthur C. Clarke",
category:"Technology"
},

{
quote:"The science of today is the technology of tomorrow.",
author:"Edward Teller",
category:"Technology"
},

{
quote:"Success is not final, failure is not fatal: it is the courage to continue that counts.",
author:"Winston Churchill",
category:"Success"
},

{
quote:"Opportunities don't happen. You create them.",
author:"Chris Grosser",
category:"Success"
},

{
quote:"Success usually comes to those who are too busy to be looking for it.",
author:"Henry David Thoreau",
category:"Success"
},

{
quote:"I'm not arguing, I'm just explaining why I'm right.",
author:"Unknown",
category:"Humor"
},

{
quote:"Life is short. Smile while you still have teeth.",
author:"Unknown",
category:"Humor"
},

{
quote:"Behind every great man is a woman rolling her eyes.",
author:"Jim Carrey",
category:"Humor"
},

{
quote:"Dream big and dare to fail.",
author:"Norman Vaughan",
category:"Motivation"
},

{
quote:"Innovation distinguishes between a leader and a follower.",
author:"Steve Jobs",
category:"Technology"
},

{
quote:"The road to success is always under construction.",
author:"Lily Tomlin",
category:"Success"
}

];

const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const category = document.getElementById("category");
const search = document.getElementById("search");
const message = document.getElementById("message");

function getFilteredQuotes(){

    const selectedCategory = category.value;
    const keyword = search.value.toLowerCase();

    return quotes.filter(q=>{

        const matchCategory =
        selectedCategory==="All" ||
        q.category===selectedCategory;

        const matchSearch =
        q.quote.toLowerCase().includes(keyword) ||
        q.author.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;

    });

}

function displayRandomQuote(){

    const filtered = getFilteredQuotes();

    if(filtered.length===0){

        quoteText.textContent="No matching quotes found.";
        authorText.textContent="";
        return;

    }

    const random =
    filtered[Math.floor(Math.random()*filtered.length)];

    quoteText.textContent=`"${random.quote}"`;
    authorText.textContent=`— ${random.author}`;

}

document.getElementById("newQuote").addEventListener("click",displayRandomQuote);

category.addEventListener("change",displayRandomQuote);

search.addEventListener("input",displayRandomQuote);

document.getElementById("copyQuote").addEventListener("click",()=>{

    if(authorText.textContent==="") return;

    const text =
    `${quoteText.textContent}\n${authorText.textContent}`;

    navigator.clipboard.writeText(text);

    message.textContent="✅ Quote copied to clipboard!";

    setTimeout(()=>{
        message.textContent="";
    },2000);

});

displayRandomQuote();