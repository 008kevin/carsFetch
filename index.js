import input from "./input.js";
const apiBase = "https://surveys-5jvt.onrender.com/api/cars";

let task;
do {
    task = await input("Mit szeretne csinálni? (get, post, put, delete, getid, quit)");
    switch (task) {
        case "get":
            console.log(await get())
            break;
        case "post":
            let model = await input("Új autó modellje: ");
            let brand = await input("Új autó márkája: ");
            let year = await input("Új autó évjárata: ");
            console.log(await post(model,brand,year));
            break;
        case "put":
            break;
        case "delete":
            break;
        case "getid":
            break;
    }
} while (task != "quit")


function get() {
    return fetch(apiBase)
    .then((request) => {
        return request.json();
    })
    .then((json) => {
        return json;
    });
}

function getById(id) {
    fetch(apiBase+`/${id}`)
    .then((request) => {
        return request.json();
    })
    .then((json) => {
        return json;
    });
}

function post(model, brand, year) {
    return fetch(apiBase, {
        method: 'POST',
        body: JSON.stringify({
            "model": model,
            "brand": brand,
            "year": year
        }),
        headers: {
            'content-type': "application/json; charset=UTF=8"
        }
    })
    .then((request) => {
        return request.json();
    })
    .then((json) => {
        return json;
    });
}

function put(id, model, brand, year) {
    fetch(apiBase + `/${id}`, JSON.stringify({
        method: "PUT",
        body: {
            'model': model,
            'brand': brand,
            'year': year
        },
        headers: {
            'content-type': "application/json; charset=UTF=8"
        }
    }))
    .then((request) => {
        return request.json();
    })
    .then((json) => {
        return json;
    });
}

function remove(id) {
    fetch(apiBase+`/${id}`, JSON.stringify({
        method: "DELETE"
    }))
    .then((request) => {
        return request.json();
    })
    .then((json) => {
        return json;
    });
}