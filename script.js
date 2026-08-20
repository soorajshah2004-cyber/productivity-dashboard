function openClosePage() {
    let cardContainer = document.querySelector(".card-container")
    let card = document.querySelectorAll(".card")
    let cardFullPage = document.querySelectorAll(".card-fullpage")
    let closeBtn = document.querySelectorAll(".close")
    let weatherContainer = document.querySelector(".date-weather-conatiner")
    let productivityNav = document.querySelector(".productivity-nav")

    card.forEach(function (elem) {
        elem.addEventListener("click", function () {
            cardFullPage[elem.id].classList.remove("hidden")
            cardContainer.classList.add("hidden")
            weatherContainer.classList.add("hidden")
            productivityNav.classList.add("hidden")
        })
    })

    closeBtn.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
            cardFullPage[idx].classList.add("hidden")
            cardContainer.classList.remove("hidden")
            weatherContainer.classList.remove("hidden")
            productivityNav.classList.remove("hidden")
        })
    })

}

openClosePage()


function changeTheme() {

    let theme = document.querySelector(".theme")

    let rootElement = document.documentElement

    let flag = 0
    theme.addEventListener("click", function () {

        if (flag === 0) {
            rootElement.style.setProperty("--pri", "#525EA7")
            rootElement.style.setProperty("--sec", "#5FACD3")
            rootElement.style.setProperty("--ter", "#97DDE9")
            flag = 1
        }
        else if (flag === 1) {
            rootElement.style.setProperty("--pri", "#44444E")
            rootElement.style.setProperty("--sec", "#715A5A")
            rootElement.style.setProperty("--ter", "#D3DAD9")
            flag = 2
        }
        else if (flag === 2) {
            rootElement.style.setProperty("--pri", "#AACDDC")
            rootElement.style.setProperty("--sec", "#F3E3D0")
            rootElement.style.setProperty("--ter", "#D2C4B4")
            flag = 3
        }
        else if (flag === 3) {
            rootElement.style.setProperty("--pri", "#5E244E")
            rootElement.style.setProperty("--sec", "#AA1C41")
            rootElement.style.setProperty("--ter", "#FFE8B4")
            flag = 0
        }

    })
}

changeTheme()

function dateWeather() {


    let latitude = null
    let longitude = null

    function getLocation() {
        navigator.geolocation.getCurrentPosition(function (position) {

            latitude = position.coords.latitude
            longitude = position.coords.longitude

            console.log("Latitude:", latitude)
            console.log("Longitude:", longitude)

            weatherData()

            getCityData()
        })
    }

    getLocation()


    let city = document.querySelector(".date-container .city")

    async function getCityData() {

        let response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)

        let data = await response.json()
        console.log(data);

        city.innerHTML = `${data.locality}(${data.principalSubdivision})`
    }


    let allMonths = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"]
    let allWeekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

    function updateDateTime() {

        let dateText = document.querySelector(".date-container .datetext")
        let dayNTime = document.querySelector(".date-container .day-time")

        let date = new Date()

        let todaysDate = date.getDate()
        let month = allMonths[date.getMonth()]
        let year = date.getFullYear()


        function dateNTime() {
            let weekDay = allWeekDays[date.getDay()]
            let hours = date.getHours()
            let minutes = date.getMinutes()
            let seconds = date.getSeconds()

            let period = hours >= 12 ? "PM" : "AM"

            hours = hours % 12
            hours = hours === 0 ? 12 : hours

            return `${weekDay}, ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")} ${period}`
        }


        dateText.innerHTML = `${todaysDate} ${month}, ${year}`
        dayNTime.innerHTML = dateNTime()
    }

    updateDateTime()

    setInterval(updateDateTime, 1000)


    function getWeatherText(code) {
        if (code === 0) return "Clear Sky"
        else if (code === 1) return "Mainly Clear"
        else if (code === 2) return "Partly Cloudy"
        else if (code === 3) return "Overcast"
        else if (code === 45 || code === 48) return "Foggy"
        else if (code >= 51 && code <= 57) return "Drizzle"
        else if (code >= 61 && code <= 67) return "Rain"
        else if (code >= 71 && code <= 77) return "Snow"
        else if (code >= 80 && code <= 82) return "Rain Showers"
        else if (code >= 95) return "Thunderstorm"
    }


    let temperature = document.querySelector(".weather-container .temperatue")
    let weatherCode = document.querySelector(".weather-container .weather-code")
    let precipitation = document.querySelector(".weather-container .precipitation")
    let humidity = document.querySelector(".weather-container .humidity")
    let wind = document.querySelector(".weather-container .wind")


    async function weatherData() {

        let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto`)
        let data = await response.json()
        console.log(data);
        temperature.innerHTML = `${data.current.temperature_2m}°C`
        weatherCode.innerHTML = getWeatherText(data.current.weather_code)
        precipitation.innerHTML = `Precipitation: ${data.current.precipitation}mn`
        humidity.innerHTML = `Humidity: ${data.current.relative_humidity_2m}%`
        wind.innerHTML = `Wind: ${data.current.wind_speed_10m} km/h`

    }

}

dateWeather()

function todoList() {

    let currentTask = [
        {
            task: "study",
            details: "okay",
            imp: true
        },
        {
            task: "breakfast",
            details: "okay",
            imp: true
        },
        {
            task: "dinner",
            details: "okay",
            imp: true
        },
        {
            task: "play",
            details: "okay",
            imp: false
        },
    ]

    // localStorage.clear()
    let storedTask = localStorage.getItem("currentTask")
    storedTask = JSON.parse(storedTask);
    if (storedTask !== null) {
        currentTask = storedTask
        renderTask()
    }

    function renderTask() {
        let allTask = document.querySelector(".all-task")

        let sum = ""
        currentTask.forEach(function (elem) {
            sum = sum + `<div class="task">
        <h5>${elem.task} <span class="${elem.imp}">imp</span> </h5>
        <button class="markBtn" type="submit">Mark As Completed</button>
        </div>`
        })
        allTask.innerHTML = sum

        let markBtnAll = document.querySelectorAll(".markBtn")

        markBtnAll.forEach(function (markBtn, indx) {
            markBtn.addEventListener("click", function () {
                currentTask.splice(indx, 1)
                renderTask()
                localStorage.setItem("currentTask", JSON.stringify(currentTask))
            })
        })


    }

    renderTask()



    let form = document.querySelector("form")
    let taskName = document.querySelector("input")
    let taskDetails = document.querySelector("#detail")
    let taskCheck = document.querySelector("#check")

    form.addEventListener("submit", function (event) {
        event.preventDefault()

        if (taskName.value) {

            currentTask.push(
                {
                    task: taskName.value,
                    details: taskDetails.value,
                    imp: taskCheck.checked
                }
            )
        }

        taskName.value = ""
        taskDetails.value = ""
        taskCheck.checked = false

        renderTask()
        localStorage.setItem("currentTask", JSON.stringify(currentTask))


    })

}

todoList()

function dailyPlanner() {

    let hours = Array.from({ length: 18 }, (elem, idx) => `${6 + idx}:00 - ${7 + idx}:00`)

    let dayPlanner = document.querySelector(".day-planner")

    let wholeDaySum = ""

    dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {}

    hours.forEach(function (elem, idx) {

        let savedPlanData = dayPlanData[idx] || ""

        wholeDaySum = wholeDaySum + `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id="${idx}" class="text" type="text" name="" placeholder="..." value="${savedPlanData}">
                </div>`
    })

    dayPlanner.innerHTML = wholeDaySum


    let dayPlannerInput = document.querySelectorAll(".day-planner .text")
    dayPlannerInput.forEach(function (elem) {
        elem.addEventListener("input", function () {

            dayPlanData[elem.id] = elem.value

            localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData))

        })
    })
}

dailyPlanner()


function motivationalQuote() {
    let motivationQuote = document.querySelector(".motivation-line p")
    let motivationAuthor = document.querySelector(".motivation-footer h4")
    async function fetchQuotes() {
        let response = await fetch("https://dummyjson.com/quotes/random?utm_source=chatgpt.com")
        let data = await response.json()
        motivationQuote.innerHTML = data.quote
        motivationAuthor.innerHTML = data.author
    }

    fetchQuotes()

}

motivationalQuote()


function pomodoroTimer() {

    let timerInterval = null
    let totalSeconds = 25 * 60

    let pomodoroTimeDisplay = document.querySelector(".pomodoro-container h2")
    let startBtn = document.querySelector(".pomodoro-buttons .start-btn")
    let pauseBtn = document.querySelector(".pomodoro-buttons .pause-btn")
    let resetBtn = document.querySelector(".pomodoro-buttons .reset-btn")


    function timeUpdate() {
        let minutes = Math.floor(totalSeconds / 60)
        let seconds = totalSeconds % 60
        pomodoroTimeDisplay.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
    }

    timeUpdate()

    let currentMode = "pomodoro"

    function startTimer() {
        clearInterval(timerInterval)
        timerInterval = setInterval(function () {
            if (totalSeconds > 0) {
                totalSeconds--
                timeUpdate()
            }
            else {
                clearInterval(timerInterval)
            }
        }, 1000)
    }

    function pauseTimer() {
        clearInterval(timerInterval)
    }

    function resetTimer() {
        clearInterval(timerInterval)

        if (currentMode === "pomodoro") {
            totalSeconds = 25 * 60
        }
        else if (currentMode === "short") {
            totalSeconds = 5 * 60
        }
        else if (currentMode === "long") {
            totalSeconds = 15 * 60
        }
        timeUpdate()
    }
    startBtn.addEventListener("click", startTimer)

    pauseBtn.addEventListener("click", pauseTimer)

    resetBtn.addEventListener("click", resetTimer)


    let pomodoroTime = document.querySelector(".pomodoro-pomo")
    let shortBreak = document.querySelector(".pomodoro-short")
    let longBreak = document.querySelector(".pomodoro-long")

    pomodoroTime.style.backgroundColor = "var(--sec)"


    function updatePomodoroTheme() {

        pomodoroTime.style.backgroundColor = "var(--ter)"
        shortBreak.style.backgroundColor = "var(--ter)";
        longBreak.style.backgroundColor = "var(--ter)"

        if (currentMode === "pomodoro") {
            pomodoroTime.style.backgroundColor = "var(--sec)"
        }
        else if (currentMode === "short") {
            shortBreak.style.backgroundColor = "var(--sec)"
        }
        else if (currentMode === "long") {
            longBreak.style.backgroundColor = "var(--sec)"
        }
    }

    pomodoroTime.addEventListener("click", function () {
        pauseTimer()
        currentMode = "pomodoro"

        totalSeconds = 25 * 60
        timeUpdate()
        updatePomodoroTheme()
    })

    shortBreak.addEventListener("click", function () {
        pauseTimer()
        currentMode = "short"
        totalSeconds = 5 * 60
        timeUpdate()
        updatePomodoroTheme()
    })

    longBreak.addEventListener("click", function () {
        pauseTimer()
        currentMode = "long"
        totalSeconds = 15 * 60
        timeUpdate()
        updatePomodoroTheme()
    })


}

pomodoroTimer()


function dailyGoals() {

    let goalInput = document.querySelector(".goal-input")
    let goalDetails = document.querySelector(".goal-details")
    let goalCheck = document.querySelector(".goal-check")


    let currentGoals = [
        {
            goalName: "to wakeUp",
            details: "to study early",
            imp: true
        },

        {
            goalName: "to be consistent",
            details: "to complete the course",
            imp: true
        },
        {
            goalName: "to be discipline",
            details: "to never be distracted",
            imp: true
        },
    ]

    let storedGoals = localStorage.getItem("currentGoals")

    storedGoals = JSON.parse(storedGoals)
    if (storedGoals !== null) {
        currentGoals = storedGoals
    }


    function renderAllGoals() {

        let allGoals = document.querySelector(".all-goals")

        let sum = ""
        currentGoals.forEach(function (elem) {

            sum = sum + `<div class="goal">
        <h5>${elem.goalName} <span class="${elem.imp}">imp</span> </h5>
        <button class="goal-markBtn" type="submit">Mark As Completed</button>
        </div>`
        })

        allGoals.innerHTML = sum


        let markAsCompletedBtn = document.querySelectorAll(".goal-markBtn")

        markAsCompletedBtn.forEach(function (btn, idx) {
            btn.addEventListener("click", function () {
                currentGoals.splice(idx, 1)
                localStorage.setItem("currentGoals", JSON.stringify(currentGoals))
                renderAllGoals()
            })
        })
    }

    renderAllGoals()



    let goalForm = document.querySelector(".add-goals form")

    goalForm.addEventListener("submit", function (event) {
        event.preventDefault()
        if (goalInput.value) {
            currentGoals.push({
                goalName: goalInput.value,
                details: goalDetails.value,
                imp: goalCheck.checked
            })
        }
        goalInput.value = ""
        goalDetails.value = ""
        goalCheck.checked = false
        localStorage.setItem("currentGoals", JSON.stringify(currentGoals))
        renderAllGoals()

    })
}

dailyGoals()




