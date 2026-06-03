document.addEventListener("DOMContentLoaded", () => {
  const siteID = "gabrelyan_granta_site"; 
  const counterElement = document.getElementById("count");
  fetch(`https://counterapi.dev{siteID}/visits/up`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Ошибка сети');
      }
      return response.json();
    })
    .then(data => {
      if (data && data.value) {
        counterElement.textContent = data.value;
      }
    })
    .catch(error => {
      console.error("Не удалось загрузить глобальный счетчик:", error);
      let localVisits = localStorage.getItem("local_backup_counter") || 0;
      localVisits = parseInt(localVisits) + 1;
      localStorage.setItem("local_backup_counter", localVisits);
      counterElement.textContent = localVisits;
    });
});