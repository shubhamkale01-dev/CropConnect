/* ============================================================
   FARMCONNECT AI — CHART.JS
   Simple canvas-based price trend chart (no library dependency)
   ============================================================ */

const ChartEngine = {

  colors: {
    line: '#2d7a4f',
    lineGlow: 'rgba(45,122,79,0.1)',
    grid: '#e8f5ee',
    label: '#9aada5',
    dot: '#ffffff',
    dotBorder: '#2d7a4f',
    amber: '#f59e0b',
  },

  buyerColors: {
    line: '#f59e0b',
    lineGlow: 'rgba(245,158,11,0.1)',
    grid: '#fef3c7',
    label: '#9aada5',
    dot: '#ffffff',
    dotBorder: '#f59e0b',
  },

  draw(canvasId, data, labels, isBuyer = false) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const colors = isBuyer ? this.buyerColors : this.colors;

    // Resize canvas to match display size
    const rect = canvas.parentElement.getBoundingClientRect();
    const W = rect.width > 0 ? rect.width - 32 : 318;
    const H = 160;
    canvas.width = W;
    canvas.height = H;

    ctx.clearRect(0, 0, W, H);

    const PAD_L = 52, PAD_R = 16, PAD_T = 16, PAD_B = 36;
    const chartW = W - PAD_L - PAD_R;
    const chartH = H - PAD_T - PAD_B;

    const minVal = Math.min(...data) * 0.97;
    const maxVal = Math.max(...data) * 1.03;
    const range = maxVal - minVal || 1;

    const xStep = chartW / (data.length - 1);

    const toX = (i) => PAD_L + i * xStep;
    const toY = (v) => PAD_T + chartH - ((v - minVal) / range) * chartH;

    // Grid lines
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = PAD_T + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(PAD_L, y);
      ctx.lineTo(W - PAD_R, y);
      ctx.stroke();
      // Y label
      const val = maxVal - (range / 4) * i;
      ctx.fillStyle = colors.label;
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('₹' + Math.round(val).toLocaleString('en-IN'), PAD_L - 6, y + 4);
    }

    // Gradient fill under line
    const gradient = ctx.createLinearGradient(0, PAD_T, 0, PAD_T + chartH);
    gradient.addColorStop(0, colors.lineGlow.replace('0.1', '0.3'));
    gradient.addColorStop(1, colors.lineGlow.replace('0.1', '0.0'));
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(data[0]));
    for (let i = 1; i < data.length; i++) {
      const cpX = (toX(i - 1) + toX(i)) / 2;
      ctx.bezierCurveTo(cpX, toY(data[i - 1]), cpX, toY(data[i]), toX(i), toY(data[i]));
    }
    ctx.lineTo(toX(data.length - 1), PAD_T + chartH);
    ctx.lineTo(toX(0), PAD_T + chartH);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(data[0]));
    for (let i = 1; i < data.length; i++) {
      const cpX = (toX(i - 1) + toX(i)) / 2;
      ctx.bezierCurveTo(cpX, toY(data[i - 1]), cpX, toY(data[i]), toX(i), toY(data[i]));
    }
    ctx.strokeStyle = isBuyer ? colors.line : colors.line;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Dots + X labels
    data.forEach((v, i) => {
      const x = toX(i), y = toY(v);
      // Dot
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = colors.dot;
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      // X label
      ctx.fillStyle = colors.label;
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], x, H - 8);
    });

    // Current price annotation
    const lastX = toX(data.length - 1);
    const lastY = toY(data[data.length - 1]);
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillStyle = isBuyer ? colors.line : colors.line;
    ctx.textAlign = 'right';
    ctx.fillText('₹' + data[data.length - 1].toLocaleString('en-IN'), lastX + 2, lastY - 10);
  },

  drawDefault(canvasId, isBuyer = false) {
    const defaultCrop = 'Wheat';
    const data = AppData.priceTrends[defaultCrop];
    const labels = AppData.trendLabels;
    this.draw(canvasId, data, labels, isBuyer);
  },

  update(canvasId, cropName, isBuyer = false) {
    const data = AppData.priceTrends[cropName] || AppData.priceTrends['Wheat'];
    this.draw(canvasId, data, AppData.trendLabels, isBuyer);
  }
};
