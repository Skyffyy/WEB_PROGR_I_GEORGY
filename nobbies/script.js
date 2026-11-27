console.log("script.js is connected");

// 1. Array: the data lives here, the page is only a picture of it
const hobbies = ["Football", "Play computer games", "Spending time with friends and family", "Programming", "Cars"];

console.log(hobbies.length); // 5
console.log(hobbies[0]);     // "Football"
console.log(hobbies[5]);     // undefined
/*
    Why is the index of the last hobby 4?
    Indexes start at 0, so 5 items have indexes 0, 1, 2, 3, 4.
    The last index is always length - 1. hobbies[5] does not exist, so it is undefined.
*/

// 2. Loop
for (let i = 0; i < hobbies.length; i++) {
    console.log(i, hobbies[i]);
}
/*
    With <= instead of < one more line appears: "5 undefined".
    Why hobbies.length and not 5?
    The array changes (push adds, splice removes), so its size is not always 5.
    hobbies.length is always the current size.
*/

// Extra: the same loop with for...of (no index, just the values)
for (const h of hobbies) {
    console.log(h);
}
/*
    Why does step 7 still need i?
    splice(i, 1) needs the position of the item in the array.
    for...of only gives the value, not its index.
*/

const list = document.getElementById("hobby-list");
const input = document.getElementById("new-hobby");
const addButton = document.getElementById("add-button");
const message = document.getElementById("message");
const count = document.getElementById("count");
const shuffleButton = document.getElementById("shuffle-button");
const sortButton = document.getElementById("sort-button");
const randomButton = document.getElementById("random-button");

// 3. Draw the page from the array
function drawList() {
    list.innerHTML = "";
    /*
        Without this line and with drawList() called twice, there are 10 rows:
        the old ones stay and the same 5 are added again.
        Ctrl+U (page source) shows an empty <ul>, because that is the HTML file.
        F12 → Elements shows the <li> items, because JavaScript created them after loading.
    */

    for (let i = 0; i < hobbies.length; i++) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = hobbies[i];

        // 7. Delete: change the array, then redraw
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function () {
            hobbies.splice(i, 1);
            drawList();
        });
        /*
            After Shuffle the right row is still deleted, because drawList()
            builds new buttons after every change, each with its current i.
        */

        li.appendChild(span);
        li.appendChild(deleteButton);
        list.appendChild(li);
    }

    // 4. Counter
    count.textContent = "Hobbies: " + hobbies.length;
}

// 4. Add
addButton.addEventListener("click", function () {
    const text = input.value.trim();
    if (text === "") {
        message.textContent = "Enter a hobby!";
        return;
    }

    // Extra: no duplicates
    if (hobbies.includes(text)) {
        message.textContent = "Already exists!";
        return;
    }

    message.textContent = "";
    hobbies.push(text);
    drawList();

    input.value = "";
    input.focus();
});

// Enter works like the button
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addButton.click();
    }
});

// 5. Shuffle (Fisher-Yates)
console.log(Math.random());
console.log(Math.random());
console.log(Math.random());

shuffleButton.addEventListener("click", function () {
    for (let i = hobbies.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const k = hobbies[i];
        hobbies[i] = hobbies[j];
        hobbies[j] = k;
    }
    drawList();
});
/*
    Why is j always from 0 to i?
    Math.random() gives a number from 0 up to (not including) 1.
    Times (i + 1) it is from 0 up to (not including) i + 1, and Math.floor
    rounds down, so j is a whole number 0, 1, ... i.
    What does k do?
    It keeps hobbies[i] for a moment. Without it, hobbies[i] = hobbies[j]
    would overwrite the value and it would be lost before the swap.
*/

// 6. Sort A-Z
sortButton.addEventListener("click", function () {
    // hobbies.sort(); compares character codes, see the comment below
    hobbies.sort(function (a, b) {
        return a.localeCompare(b, "lv");
    });
    drawList();
});
/*
    Why is sort() without a function wrong?
    It compares strings by character codes. Lowercase letters come after
    all uppercase ones ("anime" goes after "Zumba"), and letters like Č, Š, Ē
    have codes bigger than Z, so they end up at the end.
    localeCompare(b, "lv") uses real alphabet order: C, Č, D ...
*/

// Extra: random hobby
randomButton.addEventListener("click", function () {
    if (hobbies.length === 0) {
        message.textContent = "The list is empty!";
        return;
    }
    const r = Math.floor(Math.random() * hobbies.length);
    message.textContent = "Random hobby: " + hobbies[r];
});

drawList();

/*
    7. Add a hobby, then F5: what is left?
    The same 5 starting hobbies in the original order.
    After F5 script.js runs again and creates the array from the code above.
    Added, deleted and reordered items lived only in memory and were not saved.
*/