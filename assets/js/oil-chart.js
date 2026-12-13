/* Project 03: gap D = CAR Amazon − CAR Walmart for the 8 oil shocks (Chart.js, horizontal bars) */
(function () {
  var canvas = document.getElementById("shock-chart");
  if (!canvas || typeof Chart === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) Chart.defaults.animation = false;

  // date, label, 3-day WTI move (%), CAR AMZN (%), CAR WMT (%), D (pp)
  var shocks = [
    ["2026-03-05", "Mar 5",  26.9,  3.80, -1.17,  4.97],
    ["2026-03-26", "Mar 26", 14.4,  1.12,  2.33, -1.20],
    ["2026-05-08", "May 8",   7.5, -4.44,  0.32, -4.76],
    ["2026-06-01", "Jun 1",   9.4, -7.68,  1.66, -9.34],
    ["2026-07-13", "Jul 13", 11.4,  3.48,  0.39,  3.09],
    ["2026-08-06", "Aug 6",   9.1, -5.21,  2.81, -8.01],
    ["2026-09-08", "Sep 8",  11.7, -0.79,  0.52, -1.30],
    ["2026-10-15", "Oct 15", 14.2, -0.08,  8.30, -8.38]
  ];

  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function fmt(v, d, plus) {
    if (v === 0) return "0";
    var s = Math.abs(v).toFixed(d);
    return (v < 0 ? "−" : plus ? "+" : "") + s;
  }

  var labelsPlugin = {
    id: "valueLabels",
    afterDatasetsDraw: function (chart) {
      var ctx = chart.ctx;
      ctx.save();
      ctx.font = "700 12px Inter, sans-serif";
      ctx.fillStyle = css("--text");
      ctx.textBaseline = "middle";
      chart.getDatasetMeta(0).data.forEach(function (bar, i) {
        var v = shocks[i][5];
        ctx.textAlign = v < 0 ? "right" : "left";
        ctx.fillText(fmt(v, 2, true), bar.x + (v < 0 ? -6 : 6), bar.y);
      });
      ctx.restore();
    }
  };

  var chart;
  function build() {
    if (chart) chart.destroy();
    var neg = css("--d1"), pos = css("--d4");
    chart = new Chart(canvas, {
      type: "bar",
      data: {
        labels: shocks.map(function (s) { return s[1]; }),
        datasets: [{
          label: "Gap D (pp)",
          data: shocks.map(function (s) { return s[5]; }),
          backgroundColor: shocks.map(function (s) { return s[5] < 0 ? neg : pos; }),
          borderColor: shocks.map(function (s) { return s[5] < 0 ? neg : css("--heading"); }),
          borderWidth: 1.5,
          borderRadius: 4
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { right: 8 } },
        scales: {
          x: {
            min: -14, max: 8,
            ticks: { color: css("--muted"), callback: function (v) { return fmt(v, 0, true); } },
            grid: { color: function (c) { return c.tick.value === 0 ? css("--text") : css("--border"); } },
            title: { display: true, text: "Gap D = CAR Amazon − CAR Walmart (percentage points)", color: css("--muted") }
          },
          y: { ticks: { color: css("--muted") }, grid: { display: false },
               title: { display: true, text: "Oil shock, 2026", color: css("--muted") } }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: function (items) { return shocks[items[0].dataIndex][0]; },
              label: function (item) {
                var s = shocks[item.dataIndex];
                return [
                  "3-day WTI move: " + fmt(s[2], 1, true) + "%",
                  "CAR AMZN: " + fmt(s[3], 2, false) + "%",
                  "CAR WMT: " + fmt(s[4], 2, false) + "%",
                  "Gap D: " + fmt(s[5], 2, true) + " pp"
                ];
              }
            }
          }
        }
      },
      plugins: [labelsPlugin]
    });
  }

  build();
  new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", build);
  }
})();
