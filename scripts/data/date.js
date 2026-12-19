export function todayDate() {
    const date = new Date();
    const weekDay = date.toLocaleDateString("en-US", {
        weekday: "short"
    }).toUpperCase();
    const month = date.toLocaleDateString("en-US", {
        month: "short"
    }).toUpperCase();
    const day = date.toLocaleDateString("en-US", {
        day: "numeric"
    }).toUpperCase();

    return `${weekDay}, ${month} ${day}`;
}