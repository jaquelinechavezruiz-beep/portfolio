/* Charts for the BDI 475 case-study pages (04, 05, 06).
   Each <canvas data-chart="id"> is drawn from the matching entry in CONFIGS. */
(function () {
  if (typeof Chart === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) Chart.defaults.animation = false;

  var int = function (v) { return Math.round(v).toLocaleString("en-US"); };
  var dec1 = function (v) { return v.toFixed(1); };
  var usd2 = function (v) { return "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var pct2 = function (v) { return v.toFixed(2) + "%"; };
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  var CONFIGS = {
    "makes-regs": {
      type: "hbar", color: "--d1", fmt: int, unit: "monthly registrations",
      xTitle: "Monthly registrations",
      labels: ["Toyota", "Nissan", "Honda", "Chevrolet", "Hyundai"],
      values: [702188, 258408, 214145, 175259, 163474]
    },
    "makes-trips": {
      type: "hbar", color: "--d1", fmt: dec1, unit: "average monthly trips",
      xTitle: "Average monthly trips per vehicle",
      labels: ["BYD", "Polestar", "Tesla", "Mercedes", "Toyota"],
      values: [288.1, 287.5, 287.5, 269.5, 269.0]
    },
    "room-type": {
      type: "bar", color: "--d1", fmt: usd2, unit: "average nightly price",
      yTitle: "Average nightly price ($)", xTitle: "Room type",
      labels: ["Entire home/apt", "Private room", "Hotel room", "Shared room"],
      values: [158.01, 80.01, 56.67, 33.38]
    },
    "bedrooms": {
      type: "bar", color: "--d1", fmt: usd2, unit: "average nightly price",
      yTitle: "Average nightly price ($)", xTitle: "Bedrooms",
      labels: ["1", "2", "3", "4", "5", "6", "7"],
      values: [93.81, 173.31, 248.23, 332.48, 384.69, 526.89, 1162.0],
      extra: [2108, 639, 254, 86, 29, 9, 4], extraUnit: "listings",
      fadeFrom: 5
    },
    "monthly-trips": {
      type: "line", fmt: int, unit: "trips", xTitle: "Month", yTitle: "Trips in the sample",
      labels: MONTHS,
      series: [
        { name: "2019", color: "--d1", dash: [7, 4], values: [77313, 77374, 89688, 79829, 84168, 80349, 79007, 81141, 76516, 82129, 79395, 79437] },
        { name: "2020", color: "--heading", values: [76255, 78726, 45565, 12612, 15618, 22092, 28129, 29010, 30265, 33488, 24501, 25586] }
      ]
    },
    "tip-share": {
      type: "line", fmt: pct2, unit: "tip share", xTitle: "Month", yTitle: "Tip as % of fare",
      labels: MONTHS, yMin: 0,
      series: [
        { name: "2019", color: "--d1", dash: [7, 4], values: [4.83, 4.54, 4.76, 4.78, 4.94, 5.27, 5.54, 5.64, 5.84, 5.63, 5.30, 5.46] },
        { name: "2020", color: "--heading", values: [5.20, 5.05, 4.56, 2.88, 3.76, 4.69, 4.30, 3.71, 4.01, 4.08, 4.09, 4.01] }
      ]
    },
    "pickup-areas": {
      type: "hbar", color: "--d1", fmt: int, unit: "trips",
      xTitle: "Trips in the sample",
      labels: ["Near North Side", "Loop", "Near West Side", "Lake View", "West Town", "Lincoln Park", "Logan Square", "Uptown", "O'Hare", "Near South Side"],
      values: [237605, 126746, 126113, 99984, 93144, 81713, 54222, 32648, 30701, 30067]
    }
  };

  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function rgba(hex, a) {
    var h = hex.replace("#", "");
    return "rgba(" + parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16) + "," + a + ")";
  }

  function describe(cfg) {
    if (cfg.series) {
      return cfg.series.map(function (s) {
        return s.name + ": " + cfg.labels.map(function (l, i) { return l + " " + cfg.fmt(s.values[i]); }).join(", ");
      }).join(". ");
    }
    return cfg.labels.map(function (l, i) { return l + " " + cfg.fmt(cfg.values[i]); }).join(", ");
  }

  function valueLabels(cfg, horizontal) {
    return {
      id: "valueLabels",
      afterDatasetsDraw: function (chart) {
        var ctx = chart.ctx;
        ctx.save();
        ctx.font = "700 12px Inter, sans-serif";
        ctx.fillStyle = css("--text");
        ctx.textBaseline = "middle";
        chart.getDatasetMeta(0).data.forEach(function (bar, i) {
          ctx.globalAlpha = cfg.fadeFrom && i >= cfg.fadeFrom ? 0.65 : 1;
          if (horizontal) {
            ctx.textAlign = "left";
            ctx.fillText(cfg.fmt(cfg.values[i]), bar.x + 6, bar.y);
          } else {
            ctx.textAlign = "center";
            ctx.textBaseline = "alphabetic";
            ctx.fillText(cfg.fmt(cfg.values[i]), bar.x, bar.y - 6);
          }
        });
        ctx.restore();
      }
    };
  }

  function draw(canvas, cfg) {
    var muted = css("--muted"), grid = css("--border");
    var horizontal = cfg.type === "hbar";
    var isLine = cfg.type === "line";
    var datasets, plugins = [];

    if (isLine) {
      datasets = cfg.series.map(function (s) {
        var c = css(s.color);
        return {
          label: s.name, data: s.values, borderColor: c, backgroundColor: c,
          borderWidth: 3, borderDash: s.dash || [], tension: 0.25,
          pointRadius: 3, pointHoverRadius: 5,
          pointStyle: s.dash ? "circle" : "rectRot"
        };
      });
    } else {
      var base = css(cfg.color);
      datasets = [{
        label: cfg.unit, data: cfg.values,
        backgroundColor: cfg.values.map(function (_, i) { return cfg.fadeFrom && i >= cfg.fadeFrom ? rgba(base, 0.45) : base; }),
        borderColor: base, borderWidth: 1, borderRadius: 4
      }];
      plugins.push(valueLabels(cfg, horizontal));
    }

    var valueAxis = {
      beginAtZero: true, grace: isLine ? "8%" : "14%",
      ticks: { color: muted, callback: function (v) { return v.toLocaleString("en-US"); } },
      grid: { color: grid },
      title: { display: true, text: horizontal ? cfg.xTitle : cfg.yTitle, color: muted }
    };
    if (cfg.yMin !== undefined) valueAxis.min = cfg.yMin;
    var catAxis = {
      ticks: { color: muted, autoSkip: isLine, maxRotation: 0 },
      grid: { display: false },
      title: { display: !!(horizontal ? false : cfg.xTitle), text: cfg.xTitle, color: muted }
    };

    return new Chart(canvas, {
      type: horizontal ? "bar" : cfg.type,
      data: { labels: cfg.labels, datasets: datasets },
      options: {
        indexAxis: horizontal ? "y" : "x",
        responsive: true, maintainAspectRatio: false,
        interaction: isLine ? { mode: "index", intersect: false } : undefined,
        scales: horizontal ? { x: valueAxis, y: catAxis } : { x: catAxis, y: valueAxis },
        plugins: {
          legend: { display: isLine, labels: { color: css("--text"), usePointStyle: true, boxWidth: 10 } },
          tooltip: {
            callbacks: {
              label: function (item) {
                var v = item.parsed[horizontal ? "x" : "y"];
                var t = (isLine ? item.dataset.label + ": " : "") + cfg.fmt(v) + (cfg.unit && !isLine ? " " + cfg.unit : "");
                if (isLine && cfg.unit === "trips") t += " trips";
                if (cfg.extra) t += " · " + int(cfg.extra[item.dataIndex]) + " " + cfg.extraUnit;
                return t;
              }
            }
          }
        }
      },
      plugins: plugins
    });
  }

  var items = [];
  document.querySelectorAll("canvas[data-chart]").forEach(function (canvas) {
    var cfg = CONFIGS[canvas.getAttribute("data-chart")];
    if (!cfg) return;
    canvas.setAttribute("role", "img");
    if (!canvas.getAttribute("aria-label")) canvas.setAttribute("aria-label", (canvas.getAttribute("data-title") || "Chart") + ". " + describe(cfg));
    items.push({ canvas: canvas, cfg: cfg, chart: draw(canvas, cfg) });
  });

  function redraw() {
    items.forEach(function (it) { it.chart.destroy(); it.chart = draw(it.canvas, it.cfg); });
  }
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", redraw);
  }
})();
