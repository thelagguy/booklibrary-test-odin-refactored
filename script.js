//array to store the book objects*
// arrBooks = [] ;

// function Book(name,pages,author){
//     this.uid =crypto.randomUUID() ;
//     this.name =name  ;
//     this.pages =pages ;
//     this.author =author
// }


// function addtolib(name,pages,author){
//     nBook = new Book(name,pages,author) ;
//     //feed values to object create

//     //send object to array/library^
//     arrBooks.push(nBook);
// }
class Library{
#book ={} ;
#arrBooks =[]; 
    constructor(name,pages,author){
        this.uid =crypto.randomUUID() ;
        this.name =name;
        this.pages =pages ;
        this.author = author ;
    }

    setbook(book){
        this.#arrBooks.push(book) ;     
    }
    getbook(){
        return this.#arrBooks ;
    }
    getbooklength(){
        return this.#arrBooks.length ;
    }
}



entry =document.querySelector(".bookshelf tbody") ; //select body and then create new





const dlg =document.querySelector(".dlg") ;
const add_b =document.querySelector(".Add") ;
const close =document.querySelector(".Close") ;
const sub =document.querySelector(".Sub") ;

 let book =document.querySelector("#bname"); ///input values for books
 let pages =document.querySelector("#pages"); ///input values for books
 let author =document.querySelector("#author"); ///input values for books



add_b.addEventListener("click", (e) =>{
    dlg.showModal();
})

close.addEventListener("click", (e) =>{
    dlg.close() ;
})

// function output(i){
//     console.log(arrBooks[i]);
// }
const row = document.querySelector(".bookshelf tbody") ;
// let start = 0;
sub.addEventListener("click", (e) =>{
    if (book.value !==""){
        e.preventDefault() ;

        const lib = new Library(book.value,pages.value,author.value); //class
        lib.setbook(lib) ;
        console.log(lib) ;
        let tempbook =lib.getbook() ;
        // console.log(lib.getbook(1,uid)) ;
        // addtolib(book.value,pages.value,author.value) ; //replace with class
       
        row.innerHTML =row.innerHTML + `<tr></tr>`
        
        for (let i =0 ; i <lib.getbooklength() ; i++){
            row.innerHTML =row.innerHTML + 
            // `<tr id=${arrBooks[i].uid}>
                `<td>${tempbook[i].uid}</td>
                <td>${tempbook[i].name}</td>
                <td>${tempbook[i].pages}</td>
                <td>${tempbook[i].author}</td>
                <td><input id="tick" type="checkbox"></input></td>`
            // </tr>` ;
            
        }
        // start += 1 ;
     dlg.close() ; //close after submit
    } 
   
})


