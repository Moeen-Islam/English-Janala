// level-container section
  const createElement = (arr) => {
    const htmlElement = arr.map((el) => {`<span class="btn"> ${el}</span>`})
    return(htmlElement.join(" "))
  }

  const manageLoading = (status) => {
    if(status == true){
        document.getElementById("loading").classList.remove("hidden")
        document.getElementById("word-container").classList.add("hidden")
    }else{
        document.getElementById("word-container").classList.remove("hidden")
         document.getElementById("loading").classList.add("hidden")
        
    }
  }

const loadLessons = () => {
        fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLessons(json.data))
    }

    const removeActive = () => {
        const lessonBtn = document.querySelectorAll(".lesson-btn")
        lessonBtn.forEach((btn) => {
            btn.classList.remove("active")
        })
    }
    const loadLevelword = (id) => {
        manageLoading(true);
        const url = `https://openapi.programming-hero.com/api/level/${id}`
        fetch(url)
        .then((res) => res.json())
        .then((data) => {
            displayLevelword(data.data)
            removeActive();
            const clickedBtn = document.getElementById(`lesson-btn-${id}`)
            clickedBtn.classList.add("active");
        })
    }

    const loadWordDetail = async(id) => {
        const url = `https://openapi.programming-hero.com/api/word/${id}`
        const res = await fetch(url)
        const details = await res.json()
        displayWordDetails(details.data);
    }

    const displayWordDetails = (word) => {
        const detailsBox = document.getElementById("details-container")
        detailsBox.innerHTML = `
         <div class="">
                <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
            </div>
            <div class="">
                <h2 class="font-bold">Meaning</h2>
                <p>${word.meaning}</p>
            </div>
            <div class="">
                <h2 class="font-bold">Example</h2>
                <p>${word.sentence}</p>
            </div>
            <div class="">
                <h2 class="font-bold">সমার্থক শব্দ গুলো</h2>
                 <div class="">${createElement(word.synonyms)}</div>
            </div>
            
            `


        document.getElementById("my_modal_5").showModal();
    }
    const displayLevelword = (words) => {
        const levelword = document.getElementById("word-container")
        levelword.innerHTML = ""

    if(words.length == 0){
        levelword.innerHTML = `
            <div class="font-bangla text-center col-span-full py-10 rounded-xl space-y-5">
            <img src="./assets/alert-error.png" alt="" class="mx-auto">
            <p class=" text-md font-medium text-gray-500 ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-3xl">নেক্সট Lesson এ যান</h2>
        </div>
        `
        manageLoading(false)
        return
    }

        words.forEach((word) => {
            const card = document.createElement("div")
            card.innerHTML = `
            <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
            <h2 class="font-bold text-2xl">${word.word? word.word:"No word"}</h2>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <div class="font-bangla text-2xl font-medium">${word.meaning?word.meaning : "কোনো অর্থ নাই" } / ${word.pronunciation?word.pronunciation : "Pronunciation নাই"}</div>
            <div class="flex justify-between items-center mt-6">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91ff10] hover:bg-[#1A91ff80]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1A91ff10] hover:bg-[#1A91ff80]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
            `

            levelword.append(card);
        })
        manageLoading(false);
    }

    const displayLessons = (lessons) => {
        const levelContainer= document.getElementById("level-container")
        levelContainer.innerHTML= " "
        for(let lesson of lessons){
            const btnDiv = document.createElement("div");
            console.log(lesson)
            btnDiv.innerHTML = `
                <button id="lesson-btn-${lesson.level_no}" onclick = "loadLevelword(${lesson.level_no})" href="" class="btn btn-outline btn-primary lesson-btn">
                <i class="fa-solid fa-book-open"></i> 
                Lesson - ${lesson.level_no}
                </button>
            `
            levelContainer.append(btnDiv)
        }
    }
    loadLessons()
// level-container section End

