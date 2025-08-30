
let cl= console.log;

const postsForm = document.getElementById("postsForm")
const titlecontrol = document.getElementById("title")
const contentcontrol  = document.getElementById("content")
const UserIDcontrol  = document.getElementById("UserID")
const postscontainer = document.getElementById("postscontainer")

let base_url = "https://jsonplaceholder.typicode.com";
let send_url =`${base_url}/posts`;


    let xhr = new XMLHttpRequest()

    xhr.open('GET', send_url, true)

    xhr.send(null)

    xhr.onload = () => {
        if(xhr.status >= 200 && xhr.status <= 299){
            let data = JSON.parse(xhr.response)
            cl(data)
            templating(data)
        }else{
            console.error(`work in process`)
        }
    }
    

const templating= ele =>{
    result = ''

    ele.forEach(po=>{ 
        result+=` <div class="col-md-4 mb-5" id="${po.id}">
        <div class="card h-100">
          <div class="card-header  bg-primary text-white">
            <h2 title="${po.title}">${po.title}</h2>
          </div>
          <div class="card-body">
            <p>${po.body}</p>
          </div>
          <div class="card-footer">
            <button class="btn btn-success">Edit</button>
            <button class="btn btn-danger">Remove</button>

          </div>
        </div>
      </div>`
    })

    postscontainer.innerHTML =result
}



const onPostAdd =eve=>{
    eve.preventDefault();

    let Post_obj= {
        title:titlecontrol.value,
        body: contentcontrol.value,
        userId: UserIDcontrol.value
    }

    let xhr = new XMLHttpRequest()

    xhr.open('POST', send_url, true)

    xhr.send(JSON.stringify(Post_obj))

    xhr.onload = () => {
        if(xhr.status >= 200 && xhr.status <= 299){
            let userId = JSON.parse(xhr.response)
            let col =document.createElement("div")
            col.classList =`col-md-4 mb-5`
            col.innerHTML = `
             <div class="card h-100">
          <div class="card-header  bg-primary text-white">
            <h2>${Post_obj.title}</h2>
          </div>
          <div class="card-body">
            <p>${Post_obj.body}</p>
          </div>
          <div class="card-footer">
            <button class="btn btn-success">Edit</button>
            <button class="btn btn-danger">Remove</button>

          </div>
        </div>
            `;
            postsForm.reset()
            postscontainer.prepend(col)

            cl(col)
        }else{
            console.error(`work in process`)
        }

    }



}
   


postsForm.addEventListener("submit",onPostAdd)

