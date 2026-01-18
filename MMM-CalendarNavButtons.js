Module.register("MMM-CalendarNavButtons", {
  getDom() {
    const wrapper = document.createElement("div");
    wrapper.style.padding = "10px";

    const prev = document.createElement("button");
    prev.textContent = "◀";
    prev.onclick = () => {
      this.sendNotification("CX3_GET_CONFIG", {
        callback: (currentConfig) => {
          this.sendNotification("CX3_SET_CONFIG", { monthIndex: currentConfig.monthIndex - 1 });
        }
      });
    };
    wrapper.appendChild(prev);

    const next = document.createElement("button");
    next.textContent = "▶";
    next.onclick = () => {
      this.sendNotification("CX3_GET_CONFIG", {
        callback: (currentConfig) => {
          this.sendNotification("CX3_SET_CONFIG", { monthIndex: currentConfig.monthIndex + 1 });
        }
      });
    };
    wrapper.appendChild(next);

    return wrapper;
  }
});
