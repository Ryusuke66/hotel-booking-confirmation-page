const copyBtn = document.querySelector(".copy");
const password = document.querySelector("#wifi-pw");

copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(password.textContent);

        copyBtn.textContent = "Copied!";
        copyBtn.disabled = true;

        setTimeout(() => {
            copyBtn.textContent = "Copy";
            copyBtn.disabled = false;
        }, 2000);
    } catch (err) {
        console.error(err);
    }
});

const container = document.querySelector(".container");
const sidebarBtn = document.querySelector(".sidebar-toggle");

sidebarBtn.addEventListener("click", () => {
    container.classList.toggle("compact");
});

const menuToggle = document.querySelector("#menu-toggle");
window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
        menuToggle.checked = false;
    }
});

const printBtn = document.querySelector(".print");

printBtn.addEventListener("click", () => {
    window.print();
});

const calendarBtn = document.querySelector(".add");

calendarBtn.addEventListener("click", () => {
    const ics = `BEGIN:VCALENDAR
    VERSION:2.0
    BEGIN:VEVENT
    SUMMARY:Stay at Maison Soleil
    DESCRIPTION:Booking Confirmation
    LOCATION:Maison Soleil, 12 Rue des Oliviers, Cassis
    DTSTART:20260425T150000
    DTEND:20260429T110000
    END:VEVENT
    END:VCALENDAR`;

    const blob = new Blob([ics], {type: "text/calendar"});
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Maison-Soleil-Booking.ics";
    link.click();

    URL.revokeObjectURL(url);
});