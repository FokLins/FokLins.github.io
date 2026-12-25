document.addEventListener("DOMContentLoaded", function () {
    var wishesRaw = localStorage.getItem("l2_wishes");
    var wishesCountEl = document.getElementById("stat-wishes-count");
    var topWishMetaEl = document.getElementById("top-wish-meta");

    if (wishesRaw) {
        try {
            var wishes = JSON.parse(wishesRaw);
            var activeWishes = wishes.filter(function (item) {
                return !item.done;
            });
            wishesCountEl.textContent = activeWishes.length + " шт.";
            if (activeWishes.length > 0) {
                topWishMetaEl.textContent = "Ближайшая цель: " + activeWishes[0].title;
            } else {
                topWishMetaEl.textContent = "Все запланированные цели выполнены!";
            }
        } catch (e) {
            wishesCountEl.textContent = "4 цели";
            topWishMetaEl.textContent = "Откройте раздел для управления списком";
        }
    } else {
        wishesCountEl.textContent = "4 цели";
        topWishMetaEl.textContent = "Нажмите, чтобы открыть или добавить цели";
    }

    var farmRaw = localStorage.getItem("l2_farm_logs");
    var lastFarmMetaEl = document.getElementById("last-farm-meta");

    if (farmRaw) {
        try {
            var logs = JSON.parse(farmRaw);
            if (logs.length > 0) {
                var last = logs[logs.length - 1];
                lastFarmMetaEl.textContent = "Последняя запись: " + last.date + " (" + last.location + ")";
            } else {
                lastFarmMetaEl.textContent = "Записей пока нет — добавьте первый день фарма";
            }
        } catch (e) {
            lastFarmMetaEl.textContent = "Перейти к журналу фарма по датам";
        }
    } else {
        lastFarmMetaEl.textContent = "Перейти к журналу фарма по датам";
    }
});
