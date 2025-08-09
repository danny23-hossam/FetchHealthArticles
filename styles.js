  var xhr=new XMLHttpRequest();
    var url='./health_article.json';
    var articlediv=document.getElementById("articles");
    xhr.open('GET',url,true);
    xhr.onload=function(){
        if(xhr.status>=200&&xhr.status<400){
            var articlesobj=JSON.parse(xhr.responseText);
            var articles = articlesobj.articles;
            displayarticles(articles);
        }
        else{
            console.error("error");
        }
    }
    xhr.onerror=function(){
        console.error("network error");
    }
    xhr.send();

    function displayarticles(articles){
        articlediv.innerHTML="";
    articles.forEach(article => {
         let div=document.createElement("div");
         div.classList.add("card","mb-5","mx-3","carddiv");

        let h3=document.createElement("h3");
        h3.textContent=article.title;
        div.appendChild(h3);
        let p=document.createElement("p");
        p.textContent=article.description;
        div.appendChild(p);

        let div2=document.createElement("div");
        let h4=document.createElement("h4");
        h4.textContent='Ways to Achieve:';
     div2.appendChild(h4);
        for( let i=0;i<article.ways_to_achieve.length;i++){
                let li=document.createElement("li");
            li.textContent=article.ways_to_achieve[i];
            div2.appendChild(li);
        }
        div.appendChild(div2)



 let div3=document.createElement("div");
        let h44=document.createElement("h4");
        h44.textContent='Benefits:';
     div3.appendChild(h44);
        for( let i=0;i<article.benefits.length;i++){
                let li=document.createElement("li");
            li.textContent=article.ways_to_achieve[i];
            div3.appendChild(li);
        }
        div2.appendChild(div3);
        div.appendChild(div2)




         articlediv.appendChild(div);
    });
       

        
        


    
     

    }