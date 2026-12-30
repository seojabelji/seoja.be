document.addEventListener("DOMContentLoaded", function () {
    // noinspection ES6ConvertVarToLetConst
    var headRequest = new XMLHttpRequest()
    headRequest.open("GET", "/resources/head.html", true)

    headRequest.onreadystatechange = function () {
        if (headRequest.readyState === 4 && headRequest.status === 200) {
            document.head.insertAdjacentHTML("beforeend", headRequest.responseText)
        }
    }
    headRequest.send()

    // noinspection ES6ConvertVarToLetConst
    var headerRequest = new XMLHttpRequest()
    headerRequest.open("GET", "/resources/header.html", true)

    headerRequest.onreadystatechange = function () {
        if (headerRequest.readyState === 4 && headerRequest.status === 200) {
            document.getElementById("header").innerHTML = headerRequest.responseText
        }
    }
    headerRequest.send()

    // specific functions

    // noinspection ES6ConvertVarToLetConst
    var backButton = document.getElementById("back")
    if (backButton) {
        backButton.addEventListener("click", function () {
            window.history.back()
        })
    }

    // noinspection ES6ConvertVarToLetConst
    var homeButton = document.getElementById("home")
    if (homeButton) {
        homeButton.addEventListener("click", function () {
            window.location.href = "https://seoja.be/lji/home.html"
        })
    }
})