/* Project 02: weighted average CMS rating by uninsured band (Chart.js) */
(function () {
  var canvas = document.getElementById("rating-chart");
  if (!canvas || typeof Chart === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) Chart.defaults.animation = false;

  var bands = ["0–5%", "5–10%", "10–15%", "15–20%", "20–25%", "25–30%", "30%+"];
  var ratings = [3.44, 3.22, 3.12, 3.12, 3.26, 3.42, 4.0];
  var hospitals = [302, 1610, 854, 163, 81, 12, 2];
  var FADED_FROM = 5; // last two bands are not reliable

  function css(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  // Draws the value above each bar
  var valueLabels = {
    id: "valueLabels",
    afterDatasetsDraw: function (chart) {
      var ctx = chart.ctx;
      ctx.save();
      ctx.font = "700 13px Inter, sans-serif";
      ctx.fillStyle = css("--text");
      ctx.textAlign = "center";
      chart.getDatasetMeta(0).data.forEach(function (bar, i) {
        ctx.globalAlpha = i >= FADED_FROM ? 0.6 : 1;
        ctx.fillText(ratings[i].toFixed(2), bar.x, bar.y - 6);
      });
      ctx.restore();
    }
  };

  var chart;
  var narrow = false;
  function build() {
    narrow = canvas.parentNode.clientWidth < 520;
    if (chart) chart.destroy();
    var colors = ratings.map(function (_, i) { return css("--d1"); });
    var fills = ratings.map(function (_, i) { return i >= FADED_FROM ? hexA(css("--d3"), 0.45) : css("--d1"); });
    chart = new Chart(canvas, {
      type: "bar",
      data: {
        labels: bands.map(function (b, i) { return [b, hospitals[i].toLocaleString("en-US") + (narrow ? "" : " hosp.")]; }),
        datasets: [{
          label: "Weighted average rating (stars)",
          data: ratings,
          backgroundColor: fills,
          borderColor: colors,
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 22 } },
        scales: {
          y: {
            min: 0, max: 5,
            ticks: { color: css("--muted"), stepSize: 1 },
            grid: { color: css("--border") },
            title: { display: true, text: "Weighted avg. stars", color: css("--muted") }
          },
          x: {
            ticks: { color: css("--muted"), maxRotation: 0, autoSkip: false, font: { size: narrow ? 10 : 12 } },
            grid: { display: false },
            title: { display: true, text: narrow ? "Uninsured share · rated hospitals below" : "Share of residents uninsured (rated hospitals below)", color: css("--muted") }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: function (items) { return "Uninsured: " + bands[items[0].dataIndex]; },
              label: function (item) {
                var i = item.dataIndex;
                return ratings[i].toFixed(2) + " stars · " + hospitals[i].toLocaleString("en-US") + " rated hospitals";
              }
            }
          }
        }
      },
      plugins: [valueLabels]
    });
  }

  function hexA(hex, a) {
    var h = hex.replace("#", "");
    return "rgba(" + parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16) + "," + a + ")";
  }

  build();
  window.addEventListener("resize", function () {
    if ((canvas.parentNode.clientWidth < 520) !== narrow) build();
  });
  // Rebuild when the theme changes (toggle or system setting)
  new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", build);
  }
})();
