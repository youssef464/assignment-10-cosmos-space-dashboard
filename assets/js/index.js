const dateInput = document.getElementById("apod-date-input")
const loadBtn = document.getElementById("load-date-btn")
const todayBtn = document.getElementById("today-apod-btn")
const dateInputSpan = document.getElementById("apod-date-input-span")
    let topDate = document.getElementById("apod-date")
    const image = document.getElementById("apod-image")
    const title = document.getElementById("apod-title")
    const dateDetail = document.getElementById("apod-date-detail")
    const desc = document.getElementById("apod-explanation")
    const copyRight = document.getElementById("apod-copyright")
    const dateInfo = document.getElementById("apod-date-info")
    const imageLoad=document.getElementById("apod-loading")
    const firstLink=document.getElementById("first-link")
    const secondLink=document.getElementById("second-link")
    const thirdLink=document.getElementById("third-link")
    const firstSection=document.getElementById("today-in-space")
    const secondSection=document.getElementById("launches")
    const thirdSection=document.getElementById("planets")

async function getApodData(date = new Date().toLocaleDateString("en-CA")) {
   try{
       image.classList.add("hidden")
       document.getElementById("apod-loading").innerHTML =`<i
                   class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"
                 ></i>
                 <p class="text-slate-400">Loading today's image...</p>`
       imageLoad.classList.remove("hidden")
       title.innerHTML = "Loading..."
          dateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i> Loading...`
          desc.innerHTML ="Loading description..."
          copyRight.innerHTML = ``
          dateInfo.innerHTML = "Loading..."
          dateInput.value = date
          dateInputSpan.innerHTML = new Date(dateInput.value).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone:"UTC"
          })
          
          topDate.innerHTML = `Astronomy Picture of the Day - Loading...`
       const legacyDateCode = date.replaceAll("-", "").slice(2);
    let response = await fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/${legacyDateCode}`)
    if(response.ok){
        
    imageLoad.classList.add("hidden")
    image.classList.remove("hidden")
        let responseJson = await response.json()
        console.log(responseJson.basic_html)
        image.src = responseJson.hdurl
        image.alt = responseJson.alt
        title.innerHTML = responseJson.title
        dateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${responseJson.date}`
        desc.innerHTML = responseJson.explanation
       responseJson.copyright? copyRight.innerHTML = `&copy; ${responseJson.copyright}`:copyRight.innerHTML = "Public Domain / NASA"
        dateInfo.innerHTML = responseJson.date
        dateInput.value = responseJson.date
        dateInputSpan.innerHTML = new Date(dateInput.value).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
             timeZone:"UTC"
        })
        
        topDate.innerHTML = `Astronomy Picture of the Day - ${new Date(responseJson.date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
             timeZone:"UTC"
        })}`
    }
    else{
        throw new Error()
    }
}
catch{
     imageLoad.classList.remove("hidden")
image.classList.add("hidden")
        document.getElementById("apod-loading").innerHTML = `
            <i class="fas fa-exclamation-triangle text-4xl text-red-400 mb-4"></i>
            <p class="text-slate-400">Failed to load today's image</p>
            <p class="text-slate-500 text-sm mt-2">Please try again later</p>
        `
        
}


}

getApodData()
loadBtn.addEventListener("click", function () {
    if(dateInput.value){
        getApodData(dateInput.value)
    }
})
todayBtn.addEventListener("click", function () {
    getApodData()
})
dateInput.addEventListener("input", function () {
    dateInputSpan.innerHTML = new Date(dateInput.value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
         timeZone:"UTC"
    })
})

firstLink.addEventListener("click",function(){
    firstLink.classList.add("bg-blue-500/10" ,"text-blue-400")
    firstLink.classList.remove("text-slate-300","hover:bg-slate-800")
    secondLink.classList.add("text-slate-300","hover:bg-slate-800")
   secondLink.classList.remove("bg-blue-500/10" ,"text-blue-400")
   thirdLink.classList.add("text-slate-300","hover:bg-slate-800")
    thirdLink.classList.remove("bg-blue-500/10" ,"text-blue-400")
    firstSection.classList.remove("hidden")
     secondSection.classList.add("hidden")
   thirdSection.classList.add("hidden")
})
secondLink.addEventListener("click",function(){
      secondLink.classList.add("bg-blue-500/10" ,"text-blue-400")
    secondLink.classList.remove("text-slate-300","hover:bg-slate-800")
    firstLink.classList.add("text-slate-300","hover:bg-slate-800")
   firstLink.classList.remove("bg-blue-500/10" ,"text-blue-400")
   thirdLink.classList.add("text-slate-300","hover:bg-slate-800")
    thirdLink.classList.remove("bg-blue-500/10" ,"text-blue-400")
    secondSection.classList.remove("hidden")
    firstSection.classList.add("hidden")
   thirdSection.classList.add("hidden")
    
})
thirdLink.addEventListener("click",function(){
      thirdLink.classList.add("bg-blue-500/10" ,"text-blue-400")
    thirdLink.classList.remove("text-slate-300","hover:bg-slate-800")
    firstLink.classList.add("text-slate-300","hover:bg-slate-800")
    firstLink.classList.remove("bg-blue-500/10" ,"text-blue-400")
    secondLink.classList.add("text-slate-300","hover:bg-slate-800")
   secondLink.classList.remove("bg-blue-500/10" ,"text-blue-400")
    thirdSection.classList.remove("hidden")
     firstSection.classList.add("hidden")
   secondSection.classList.add("hidden")
})

async function getLaunchesData(){
    try{

        const mainState=document.getElementById("main-launch-state")
        const mainName=document.getElementById("main-launch-title")
        const mainCompany=document.getElementById("main-launch-company")
        const mainConfig=document.getElementById("main-launch-config")
        const mainLaunchDate=document.getElementById("main-launch-date")
    const mainLaunchTime=document.getElementById("main-launch-time")
    const mainLocation=document.getElementById("main-location")
    const mainCountry=document.getElementById("main-country")
    const mainDesc=document.getElementById("main-desc")
    const mainLaunchImg=document.getElementById("main-launch-image")
    const launchesGrid=document.getElementById("launches-grid")
    let response = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`)
    if(response.ok){
        
        let responseJson=await response.json()
        console.log(responseJson.results);
        let results=responseJson.results
        mainState.innerHTML=results[0].status.abbrev
        mainName.innerHTML=results[0].name  
        mainCompany.innerHTML=results[0].launch_service_provider.name    
        mainConfig.innerHTML=results[0].rocket.configuration.name
        mainLaunchDate.innerHTML=new Date(results[0].net).toLocaleDateString("en-US",{
            weekday:"long",
            month:"long",
            day:"numeric",
            year:"numeric",
            timeZone:"UTC"
        })
        mainLaunchTime.innerHTML=`${new Date(results[0].net).toLocaleTimeString("en-US",{
            hour:"2-digit",
            minute:"2-digit",
            timeZone:"UTC"
        })} UTC`
        mainLocation.innerHTML=results[0].pad.location.name
        mainCountry.innerHTML=results[0].pad.country.name
        mainDesc.innerHTML=results[0].mission.description
        mainLaunchImg.src=results[0].image.image_url
        mainLaunchImg.alt=results[0].image.name
        let container=""
        for(let i=1;i<results.length;i++){
            container+=`         <div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
            <div
            class="relative h-48 bg-slate-900/50 flex items-center justify-center"
            >
            <img
            
            class="w-full h-full object-cover "
            src="${results[i].image.image_url}"
            alt="${results[i].image.name}"
            />
            <div class="absolute top-3 right-3">
            <span
            class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
            >
            ${results[i].status.abbrev}
            </span>
            </div>
            </div>
            <div class="p-5">
            <div class="mb-3">
            <h4
            class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
            >
            ${results[i].name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
            <i class="fas fa-building text-xs"></i>
            ${results[i].launch_service_provider.name}
            </p>
            </div>
            <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-calendar text-slate-500 w-4"></i>
            <span class="text-slate-300">${new Date(results[i].net).toLocaleDateString("en-US",{
                month:"short",
                day:"numeric",
                year:"numeric",
                timeZone:"UTC"
            })}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-clock text-slate-500 w-4"></i>
            <span class="text-slate-300">${new Date(results[i].net).toLocaleTimeString("en-US",{
                hour:"2-digit",
                minute:"2-digit",
                timeZone:"UTC"
            })} UTC</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-rocket text-slate-500 w-4"></i>
            <span class="text-slate-300">${results[i].rocket.configuration.name}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
            <span class="text-slate-300 line-clamp-1">${results[i].pad.location.name}</span>
            </div>
            </div>
            <div
            class="flex items-center gap-2 pt-4 border-t border-slate-700"
            >
            <button
            class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
            >
            Details
            </button>
            <button
            class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
            >
            <i class="far fa-heart"></i>
            </button>
            </div>
            </div>
            </div>`
        }
        launchesGrid.innerHTML=container
    }
    else{
        throw new Error()
    }
    }
catch{
     const mainLaunch = document.getElementById("featured-launch")
        const launchesGrid = document.getElementById("launches-grid")
          let message = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-exclamation-triangle text-red-400 text-5xl mb-4"></i>
                <p class="text-slate-400 text-lg">Failed to load launches data</p>
                <p class="text-slate-500 text-sm mt-2">Please try again later</p>
            </div>
        `
       mainLaunch.innerHTML = message
       launchesGrid .innerHTML = message
}
}
getLaunchesData() 
async function getPlanetsData(){
    try{

        let response = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`)
        console.log(response);
        
        if(response.ok){

            let responseJson= await response.json()
        }
        else{
            throw new Error()
        }

    }
    catch{

    }

}