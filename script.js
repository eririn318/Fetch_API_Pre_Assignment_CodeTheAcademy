

function navigatePage() {
    //index.html
    if (document.getElementById("dog") && !document.getElementById("selectBreed")){
        getImage()
    //breeds.html
    }else if(document.getElementById("selectBreed")){
        getBreedList()
        getBreedImage()
    }
}




async function getImage() {
    try{
        const response = await fetch("https://api.thedogapi.com/v1/images/search")
        if(!response.ok){
            throw new Error(`Response status: ${response.status}`)
        }
 
        const data = await response.json()
        const image = document.getElementById("dog")
        image.src= data[0].url
        console.log(image)
        
    }catch(error){
        console.error(error.message)
    }
}
getImage()


async function getBreedList() {
    try{
        const response = await fetch("https://api.thedogapi.com/v1/breeds")
        if(!response.ok) {
            throw new Error(`Response status: ${response.status}`)
        }
       
     
        const data = await response.json()
        const selectBreed = document.getElementById("selectBreed")
        
        const options= data
        .map(item => `<option value="${item.id}">${item.name}</option>`)
        .join("")
  
        selectBreed.innerHTML = options
        console.log(data)

    }catch(error){
        console.error(error.message)
    }
}
getBreedList()


async function getBreedImage() {
    try{
        const select = document.getElementById("selectBreed")
        const breed = select.value
        const breedImage =document.getElementById("dog")
        const p = document.getElementById("click")
      
        const response = await fetch(`https://api.thedogapi.com/v1/images/search/?breed_id=${breed}`)
        if(!response.ok) {
            throw new Error(`Response status: ${response.status}`)
        }
     
        const data = await response.json()

        breedImage.src = data[0].url 
        const breedName = select.options[select.selectedIndex].text
         p.textContent = `Click photo to see more ${breedName}`
      
         select.addEventListener('change', getBreedImage)
         breedImage.addEventListener('click', getBreedImage)
     
        console.log(response)
        
    }catch(error){
        console.log(error.message);
    }
}
getBreedImage()

