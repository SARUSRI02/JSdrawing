
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");
const erase = document.getElementById("erase");
const clear = document.getElementById("clear");

let painting = false;
let startX, startY;
let savedImage;
let erasing = false;

canvas.addEventListener("pointerdown", (e) => {
    painting = true;

    const rect = canvas.getBoundingClientRect();
    startX = (e.clientX - rect.left) * canvas.width / rect.width;
    startY = (e.clientY - rect.top) * canvas.height / rect.height;

    savedImage = ctx.getImageData(0, 0, canvas.width, canvas.height);

    if (shape.value === "freehand" || erasing) {
        draw(e);
    }
});

canvas.addEventListener("pointermove", (e) => {
    if (!painting) return;

    if (shape.value === "freehand" || erasing) {
        draw(e);
    } else {
        ctx.putImageData(savedImage, 0, 0);
        drawShape(e);
    }
});

canvas.addEventListener("pointerup", (e) => {
    if (!painting) return;

    if (shape.value !== "freehand" && !erasing) {
        ctx.putImageData(savedImage, 0, 0);
        drawShape(e);
    }

    painting = false;
});

canvas.addEventListener("pointerleave", () => {
    if (painting) {
        painting = false;
    }
});

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

function setStyle() {
    ctx.strokeStyle = erasing ? "white" : color.value;
    ctx.lineWidth = width.value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
}

function draw(e) {
    const pos = getPosition(e);

    setStyle();

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
}

function drawShape(e) {
    const pos = getPosition(e);

    setStyle();
    ctx.beginPath();

    if (shape.value === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
    }

    else if (shape.value === "rectangle") {
        ctx.rect(
            startX,
            startY,
            pos.x - startX,
            pos.y - startY
        );
    }

    else if (shape.value === "circle") {
        const radius = Math.hypot(
            pos.x - startX,
            pos.y - startY
        );

        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
    }

    ctx.stroke();
}

canvas.addEventListener("pointerdown", () => {
    ctx.beginPath();
});

clear.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

erase.addEventListener("click", () => {
    erasing = !erasing;

    erase.textContent = erasing ? "Stop Erasing" : "Eraser";

    if (erasing) {
        shape.value = "freehand";
    }
});

shape.addEventListener("change", () => {
    erasing = false;
    erase.textContent = "Eraser";
});
